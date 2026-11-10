import os
import uuid

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.retrieval.retriever import (
    retrieve_initial_quiz_chunks,
    build_context_from_chunks
)

from app.AI.quiz_generator import generate_quiz

from app.services.evaluation import (
    evaluate_answers,
    compute_weighted_topic_performance,
    calculate_weighted_accuracy
)

from app.services.adaptation import decide_next_difficulty
from app.services.quiz_store import save_quiz, load_quiz


router = APIRouter(
    prefix="/quizzes",
    tags=["Quizzes"]
)


# -------------------------
# Request Models
# -------------------------

class QuizGenerationRequest(BaseModel):
    resource_id: str
    subject: str
    education_level: str


class StudentAnswer(BaseModel):
    question_id: int
    selected_option: str


class QuizSubmissionRequest(BaseModel):
    quiz_id: str
    answers: list[StudentAnswer]


# -------------------------
# Generate Initial Quiz
# -------------------------

@router.post("/generate")
def generate_initial_quiz(request: QuizGenerationRequest):

    try:
        uuid.UUID(request.resource_id)
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid resource_id"
        )

    metadata_path = os.path.join(
        "data/vector_store",
        f"{request.resource_id}_meta.pkl"
    )

    if not os.path.exists(metadata_path):
        raise HTTPException(
            status_code=404,
            detail="Resource not found."
        )

    initial_chunks = retrieve_initial_quiz_chunks(
        metadata_path=metadata_path,
        chunk_count=8
    )

    context = build_context_from_chunks(initial_chunks)

    quiz = generate_quiz(
        grade=request.education_level,
        subject=request.subject,
        context=context
    )

    if quiz is None:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate quiz."
        )

    quiz_id = save_quiz(
        quiz=quiz,
        resource_id=request.resource_id,
        subject=request.subject,
        education_level=request.education_level
    )

    public_questions = []
    for question in quiz["questions"]:
        public_questions.append({
            "question_id": question["question_id"],
            "topic": question["topic"],
            "difficulty": question["difficulty"],
            "question_text": question["question_text"],
            "options": question["options"]
        })

    return {
        "quiz_id": quiz_id,
        "questions": public_questions
    }


# -------------------------
# Submit and Evaluate Quiz
# -------------------------

@router.post("/submit")
def submit_quiz(request: QuizSubmissionRequest):

    quiz = load_quiz(request.quiz_id)
    if quiz is None:
        raise HTTPException(
            status_code=404,
            detail="Quiz not found."
        )

    student_answers = [
        answer.model_dump()
        for answer in request.answers
    ]

    evaluations = evaluate_answers(
        quiz= quiz,
        student_answers=student_answers
    )

    topic_stats = compute_weighted_topic_performance(
        evaluations
    )

    weighted_accuracy = calculate_weighted_accuracy(
        topic_stats
    )

    difficulty_plan = decide_next_difficulty(
        weighted_accuracy
    )

    return {
        "evaluations": evaluations,
        "weighted_accuracy": weighted_accuracy,
        "difficulty_plan": difficulty_plan
    }
import json
from app.AI.client import client
from app.AI.prompts import build_quiz_prompt, build_quiz_next_prompt
from pydantic import ValidationError
from app.AI.quiz_schema import Quiz


MODEL_NAME = "openai/gpt-oss-120b"

DIFFICULTY_WEIGHTS = {"easy": 1, "medium": 2, "hard": 3}


def parse_quiz(raw_output):
    """
    Turn the LLM's raw text into a validated quiz dict.
    Returns None if the output is not valid JSON or not a valid quiz.
    """
    try:
        data = json.loads(raw_output)
        quiz = Quiz.model_validate(data)
    except (json.JSONDecodeError, ValidationError, TypeError) as error:
        print("Invalid quiz from LLM:", error)
        print(raw_output)
        return None

    quiz_dict = quiz.model_dump()

    for question in quiz_dict["questions"]:
        question["weight"] = DIFFICULTY_WEIGHTS[question["difficulty"]]

    return quiz_dict


def generate_quiz(grade, subject, context):
    """
    Generate the student's initial quiz from the supplied study material.
    """

    prompt = build_quiz_prompt(
        grade=grade,
        subject=subject,
        context=context
    )

    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )

    raw_output = response.choices[0].message.content

    return parse_quiz(raw_output)


def generate_adaptive_quiz(
    grade,
    subject,
    context,
    chapter_difficulties,
    previous_evaluations
):
    """
    Generate a new quiz based on the student's previous performance.
    """

    prompt = build_quiz_next_prompt(
        grade=grade,
        subject=subject,
        context=context,
        chapter_difficulties=chapter_difficulties,
        previous_evaluations=previous_evaluations
    )

    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )

    raw_output = response.choices[0].message.content

    return parse_quiz(raw_output)
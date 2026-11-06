import pickle

from app.AI.quiz_generator import generate_quiz, generate_adaptive_quiz
from app.services.evaluation import (
    evaluate_answers,
    compute_weighted_chapter_performance,
    calculate_weighted_accuracy,
)
from app.services.adaptation import decide_next_difficulty


# --------------------------------------------------
# TEMPORARY: Load old study material
# --------------------------------------------------

from app.ingestion.ingest import ingest_pdf
from app.retrieval.retriever import (
    retrieve_initial_quiz_chunks,
    build_context_from_chunks
)


# --------------------------------------------------
# TEMPORARY: Terminal quiz interface
# --------------------------------------------------

def take_student_answers(quiz):
    answers = []

    print("\nAnswer the following questions:\n")

    for question in quiz["questions"]:

        print("=" * 50)
        print(
            f"Q{question['question_id']} "
            f"({question['chapter']} | {question['difficulty']})"
        )

        print(f"\n{question['question_text']}\n")

        for option, value in question["options"].items():
            print(f"{option}. {value}")

        while True:
            student_answer = input(
                "\nYour answer (A/B/C/D): "
            ).strip().upper()

            if student_answer in ["A", "B", "C", "D"]:
                break

            print("Please enter A, B, C, or D.")

        answers.append({
            "question_id": question["question_id"],
            "selected_option": student_answer
        })

        print()

    return answers


# --------------------------------------------------
# Display results
# --------------------------------------------------

def display_results(evaluations):

    print("\nResults:\n")

    for evaluation in evaluations:

        if evaluation["is_correct"]:
            status = "Correct"
        else:
            status = "Wrong"

        print(
            f"Q{evaluation['question_id']} "
            f"({evaluation['chapter']} | "
            f"{evaluation['difficulty']}): {status}"
        )

        print(
            f"Your answer: "
            f"{evaluation['selected_option']}"
        )

        if not evaluation["is_correct"]:
            print(
                f"Correct option: "
                f"{evaluation['correct_option']}"
            )

            print(
                f"Correct answer: "
                f"{evaluation['correct_answer_text']}"
            )

            print(
                f"Explanation: "
                f"{evaluation['explanation']}"
            )

        print()


# --------------------------------------------------
# Main application
# --------------------------------------------------

def main():

    print("\nAdaptive Quiz System\n")

    grade = input("Enter grade: ")
    subject = input("Enter subject: ")

    pdf_path = input("Enter PDF path: ").strip()

    resource_id = "test_resource"

    ingestion_result = ingest_pdf(
        pdf_path=pdf_path,
        resource_id=resource_id
    )

    initial_chunks = retrieve_initial_quiz_chunks(
        metadata_path=ingestion_result["metadata_path"],
        chunk_count=8
    )

    context = build_context_from_chunks(
        initial_chunks
    )

    # ==================================================
    # QUIZ 1
    # ==================================================

    print("\nGenerating first quiz...\n")

    first_quiz = generate_quiz(
        grade=grade,
        subject=subject,
        context=context
    )

    if first_quiz is None:
        print("Failed to generate quiz.")
        return

    first_answers = take_student_answers(first_quiz)

    first_evaluations = evaluate_answers(
        first_quiz,
        first_answers
    )

    display_results(first_evaluations)

    # ==================================================
    # PERFORMANCE ANALYSIS
    # ==================================================

    chapter_stats = compute_weighted_chapter_performance(
        first_evaluations
    )

    weighted_accuracy = calculate_weighted_accuracy(
        chapter_stats
    )

    difficulty_plan = decide_next_difficulty(
        weighted_accuracy
    )

    print("\nPerformance Analysis:\n")

    for chapter, accuracy in weighted_accuracy.items():

        difficulty = difficulty_plan[chapter]

        print(
            f"{chapter}: "
            f"{accuracy * 100:.0f}% "
            f"-> Next difficulty: {difficulty}"
        )

    # ==================================================
    # QUIZ 2
    # ==================================================

    print("\nGenerating adaptive quiz...\n")

    second_quiz = generate_adaptive_quiz(
        grade=grade,
        subject=subject,
        context=context,
        chapter_difficulties=difficulty_plan,
        previous_evaluations=first_evaluations
    )

    if second_quiz is None:
        print("Failed to generate adaptive quiz.")
        return

    second_answers = take_student_answers(second_quiz)

    second_evaluations = evaluate_answers(
        second_quiz,
        second_answers
    )

    display_results(second_evaluations)


if __name__ == "__main__":
    main()
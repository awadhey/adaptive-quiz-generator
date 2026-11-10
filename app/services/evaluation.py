def evaluate_answers(quiz, student_answers):
    """
    Compare student answers against the quiz answer key.

    Returns a list containing the evaluation result
    for each question.
    """

    evaluations = []

    for question in quiz["questions"]:

        student_answer = next(
            (answer["selected_option"]
            for answer in student_answers
            if answer["question_id"] == question["question_id"]), None
        )

        is_correct = (
            student_answer == question["correct_option"]
        )

        evaluations.append({
            "question_id": question["question_id"],
            "question_text": question["question_text"],
            "topic": question["topic"],
            "difficulty": question["difficulty"],
            "weight": question["weight"],
            "selected_option": student_answer,
            "is_correct": is_correct,
            "correct_option": question["correct_option"],
            "correct_answer_text": question["options"][
                question["correct_option"]
            ],
            "explanation": question["explanation"]
        })

    return evaluations


def compute_weighted_topic_performance(evaluations):
    """
    Calculate weighted correct and total scores
    for each topic.
    """

    topic_stats = {}

    for evaluation in evaluations:

        topic = evaluation["topic"]
        weight = evaluation["weight"]

        if topic not in topic_stats:
            topic_stats[topic] = {
                "weighted_correct": 0,
                "weighted_total": 0
            }

        topic_stats[topic]["weighted_total"] += weight

        if evaluation["is_correct"]:
            topic_stats[topic]["weighted_correct"] += weight

    return topic_stats


def calculate_weighted_accuracy(topic_stats):
    """
    Convert weighted topic scores into
    accuracy values between 0 and 1.
    """

    weighted_accuracy = {}

    for topic, stats in topic_stats.items():

        weighted_accuracy[topic] = round(
            stats["weighted_correct"]
            / stats["weighted_total"],
            2
        )

    return weighted_accuracy
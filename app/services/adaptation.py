def decide_next_difficulty(weighted_accuracy):
    """
    Determine the next quiz difficulty for each topic
    based on the student's weighted accuracy.

    Accuracy < 0.40       -> Easy
    Accuracy 0.40 - 0.74 -> Medium
    Accuracy >= 0.75      -> Hard
    """

    difficulty_plan = {}

    for chapter, accuracy in weighted_accuracy.items():

        if accuracy < 0.40:
            difficulty = "easy"

        elif accuracy < 0.75:
            difficulty = "medium"

        else:
            difficulty = "hard"

        difficulty_plan[chapter] = difficulty

    return difficulty_plan
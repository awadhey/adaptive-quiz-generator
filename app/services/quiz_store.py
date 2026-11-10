import json
import os
import uuid

QUIZ_DIR = "data/quizzes"


def save_quiz(quiz, resource_id, subject, education_level):
    """
    Save the full quiz (including answers) to disk.
    Returns the new quiz_id.
    """
    # 1. make sure QUIZ_DIR exists
    os.makedirs(QUIZ_DIR, exist_ok=True)
    # 2. create a quiz_id (as a string)
    quiz_id = str(uuid.uuid4())
    # 3. build a record dict with: quiz_id, resource_id, subject,
    #    education_level, and questions (from quiz["questions"])
    record_dict = { 
        "quiz_id": quiz_id,
        "resource_id": resource_id,
        "subject": subject,
        "education_level": education_level,
        "questions": quiz["questions"]
    }
    
    # 4. write the record to QUIZ_DIR/<quiz_id>.json
    quiz_file_path = os.path.join(QUIZ_DIR, f"{quiz_id}.json")
    with open(quiz_file_path, "w") as quiz_file:
        json.dump(record_dict, quiz_file, indent=2)
    # 5. return quiz_id
    return quiz_id


def load_quiz(quiz_id):
    """
    Load a saved quiz by id.
    Returns the record dict, or None if the id is invalid or not found.
    """
    # 1. reject anything that isn't a valid UUID
    try:
        uuid.UUID(quiz_id)
    except ValueError:
        return None

    # 2. build the path (same as in save_quiz)
    path = os.path.join(QUIZ_DIR, f"{quiz_id}.json")

    # 3. if the file doesn't exist, return None
    if not os.path.exists(path):
        return None

    # 4. read and return the saved record
    with open(path, "r") as file:
        return json.load(file)
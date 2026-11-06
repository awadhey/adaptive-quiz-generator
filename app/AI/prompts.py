import json


def build_quiz_prompt(grade, subject, context):
    return f"""
You are an educational quiz generator.
Student Education Level: {grade}
Subject: {subject}

You MUST generate the quiz ONLY from the study material provided below.
You are STRICTLY FORBIDDEN from using outside knowledge.
If something is not in the study material, DO NOT create a question about it.

Study Material:
----------------
{context}
----------------

Generate a multiple-choice quiz for a student.

Rules:
- Give maximum of 4 questions.
- Questions MUST be created ONLY from the Study Material above.
- Each question MUST be multiple-choice with exactly 4 options.
- Label options strictly as A, B, C, D.
- There must be ONLY ONE correct option.
- Include a mix of easy, medium, and hard questions.
- Assign a difficulty level to each question (easy | medium | hard).
- Assign a WEIGHT to each question (1–5).
- Do NOT invent facts.
- Do NOT repeat questions.
- Do NOT add explanations outside JSON.
- Assign a concise TOPIC to every question.
- The topic must describe the specific concept from the study material being tested.
- The topic MUST NOT be empty.
- Keep topic names short and consistent.
- Examples: "Breadth-First Search", "Search Performance Metrics", "Heuristic Search".
- Adjust the wording, reasoning depth, and difficulty of the questions to the student's education level.

Output ONLY valid JSON.
Do NOT include markdown.

Required JSON format:
{{
  "questions": [
    {{
      "question_id": 1,
      "topic": "",
      "difficulty": "easy | medium | hard",
      "weight": 1,
      "question_text": "",
      "options": {{
        "A": "",
        "B": "",
        "C": "",
        "D": ""
      }},
      "correct_option": "A",
      "explanation": ""
    }}
  ]
}}
"""


def build_quiz_next_prompt(
    grade,
    subject,
    context,
    chapter_difficulties=None,
    previous_evaluations=None
):
    previous_questions_text = ""

    if previous_evaluations:
        previous_questions_text = (
            "\nPreviously Asked Questions (DO NOT REPEAT):\n"
        )

        for evaluation in previous_evaluations:
            previous_questions_text += (
                f"- {evaluation['question_text']}\n"
            )

    chapter_difficulty_text = ""

    if chapter_difficulties:
        chapter_difficulty_text = (
            "\nChapter Difficulty Guidance:\n"
            f"{json.dumps(chapter_difficulties)}\n"
        )

    return f"""
You are an educational quiz generator.

You MUST generate the quiz ONLY from the study material provided below.
You are STRICTLY FORBIDDEN from using outside knowledge.
If something is not in the study material, DO NOT create a question about it.

Study Material:
----------------
{context}
----------------

{previous_questions_text}
{chapter_difficulty_text}

Generate a multiple-choice quiz for a student.

Rules:
- Give maximum of 4 questions.
- Questions MUST be created ONLY from the Study Material above.
- Each question MUST be multiple-choice with exactly 4 options.
- Label options strictly as A, B, C, D.
- There must be ONLY ONE correct option.
- Include a mix of easy, medium, and hard questions based on chapter difficulty.
- Assign a difficulty level to each question (easy | medium | hard).
- Assign a WEIGHT to each question (1–5).
- Do NOT invent facts.
- Do NOT repeat questions.
- Do NOT add explanations outside JSON.

Output ONLY valid JSON.
Do NOT include markdown.

Required JSON format:
{{
  "grade": "{grade}",
  "subject": "{subject}",
  "questions": [
    {{
      "question_id": 1,
      "topic": "",
      "difficulty": "easy | medium | hard",
      "weight": 1,
      "question_text": "",
      "options": {{
        "A": "",
        "B": "",
        "C": "",
        "D": ""
      }},
      "correct_option": "A",
      "explanation": ""
    }}
  ]
}}
"""
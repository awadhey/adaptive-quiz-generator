import json
from app.AI.client import client
from app.AI.prompts import build_quiz_prompt, build_quiz_next_prompt


MODEL_NAME = "openai/gpt-oss-120b"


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

    try:
        return json.loads(raw_output)

    except json.JSONDecodeError:
        print("Failed to parse quiz JSON.")
        print(raw_output)
        return None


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

    try:
        return json.loads(raw_output)

    except json.JSONDecodeError:
        print("Failed to parse adaptive quiz JSON.")
        print(raw_output)
        return None
from typing import Literal

from pydantic import BaseModel, Field

class QuizOptions(BaseModel):
    A: str
    B: str
    C: str
    D: str

class QuizQuestion(BaseModel):
    question_id: int
    topic: str = Field(min_length=1)
    difficulty: Literal["easy", "medium", "hard"]
    question_text: str = Field(min_length=1)
    options: QuizOptions
    correct_option: Literal["A", "B", "C", "D"]
    explanation: str

class Quiz(BaseModel):
    questions: list[QuizQuestion] = Field(min_length=1, max_length=4)
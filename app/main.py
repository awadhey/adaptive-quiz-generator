from fastapi import FastAPI

from app.api.routes.resources import router as resources_router
from app.api.routes.quizzes import router as quizzes_router


app = FastAPI(
    title="Adaptive Learning API",
    version="1.0.0"
)


# Register resource routes
app.include_router(resources_router)
app.include_router(quizzes_router)


@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }
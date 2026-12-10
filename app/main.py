import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.resources import router as resources_router
from app.api.routes.quizzes import router as quizzes_router


app = FastAPI(
    title="Adaptive Learning API",
    version="1.0.0"
)
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register resource routes
app.include_router(resources_router)
app.include_router(quizzes_router)


@app.get("/health")
def health_check():
    return {
        "status": "ok"
    }
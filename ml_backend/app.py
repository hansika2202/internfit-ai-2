
import json
import os
from pathlib import Path

import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="InternFit AI Recommendation API")

model = None
internships = None
internship_embeddings = None


@app.on_event("startup")
def load_model():
    global model, internships, internship_embeddings

    model_path = BASE_DIR / "sbert_model"
    dataset_path = BASE_DIR / "internships.csv"

    model = SentenceTransformer(str(model_path), device="cpu")

    internships = pd.read_csv(dataset_path)

    internship_embeddings = model.encode(
        internships["skills"].tolist()
    )


@app.get("/ping")
def ping():
    return {"status": "healthy"}


@app.post("/invocations")
def recommend(payload: dict):

    records = payload.get("dataframe_records")

    if not isinstance(records, list) or not records:
        raise HTTPException(400, "Invalid input records")

    predictions = []

    for record in records:
        skills = record.get("skills", "")

        if not isinstance(skills, str) or not skills.strip():
            raise HTTPException(400, "Skills are required")

        student_embedding = model.encode([skills])

        scores = cosine_similarity(
            student_embedding,
            internship_embeddings
        )[0]

        results = internships.copy()

        results["similarity_score"] = scores
        results["match_score"] = (
            scores.clip(0, 1) * 100
        ).round(2)

        results = results.sort_values(
            "similarity_score",
            ascending=False
        )

        predictions.append(
            json.dumps(results.to_dict(orient="records"))
        )

    return {
        "predictions": [
            {"recommendations": item}
            for item in predictions
        ]
    }

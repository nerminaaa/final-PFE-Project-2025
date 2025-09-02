import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    PROJECT_NAME: str = os.getenv("PROJECT_NAME", "CV Recommendation Backend")
    VERSION: str = os.getenv("VERSION", "1.0.0")
    DESCRIPTION: str = os.getenv("DESCRIPTION", "API for CV recommendations using various reranking methods.")
    COHERE_API_KEY: str = os.getenv("COHERE_API_KEY")
    BGE_API_URL: str = os.getenv("BGE_API_URL", "https://api.bge.com/v1/rerank")
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./cv_recommendation.db")
    MODEL_PATH: str = os.getenv("MODEL_PATH", "./models")  # Path to save or load models
    EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2")  # Default embedding model for cosine similarity
    ALLOWED_ORIGINS: list = os.getenv("ALLOWED_ORIGINS", "").split(",")  # CORS settings

config = Config()
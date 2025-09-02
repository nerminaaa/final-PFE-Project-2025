from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class CVData(BaseModel):
    email: str
    skills: List[str]
    experiences: List[str]
    education: List[str]

class JobDescription(BaseModel):
    description: str

class RecommendationResponse(BaseModel):
    email: str
    similarity_score: Optional[float] = None
    combined_score: Optional[float] = None
    cohere_score: Optional[float] = None
    keyword_scores: Optional[dict] = None

class RecommendationsResponse(BaseModel):
    job_description: str
    results: List[RecommendationResponse]

# Updated to handle direct file uploads rather than directory path
class CVRecommendationRequest(BaseModel):
    job_description: str
    
    class Config:
        # This allows the model to be used in Form data with file uploads
        arbitrary_types_allowed = True

class CVRecommendationResponse(BaseModel):
    cv_data: Dict[str, Any]
    similarity_score: Optional[float] = None
    combined_score: Optional[float] = None
    rerank_score: Optional[float] = None
    initial_score: Optional[float] = None
    cv_text: Optional[str] = None
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_rank_cvs():
    job_description = """
    Senior Python Developer
    
    Required Skills:
    - Python programming (5+ years experience)
    - Web development (Django, Flask)
    - Database design and implementation (SQL, NoSQL)
    - RESTful API development
    - Git version control
    """
    
    response = client.post("/api/recommendations/rank", json={"job_description": job_description, "top_n": 5})
    
    assert response.status_code == 200
    assert "results" in response.json()
    assert isinstance(response.json()["results"], list)

def test_process_cv_directory():
    response = client.post("/api/recommendations/process", json={"directory_path": "cv"})
    
    assert response.status_code == 200
    assert "processed_cvs" in response.json()
    assert isinstance(response.json()["processed_cvs"], list)
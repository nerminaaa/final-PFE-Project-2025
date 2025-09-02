import pytest

@pytest.fixture(scope="session")
def test_client():
    from fastapi.testclient import TestClient
    from app.main import app

    client = TestClient(app)
    yield client

@pytest.fixture
def sample_job_description():
    return """
    Senior Python Developer
    
    Required Skills:
    - Python programming (5+ years experience)
    - Web development (Django, Flask)
    - Database design and implementation (SQL, NoSQL)
    - RESTful API development
    - Git version control
    """
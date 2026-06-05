from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_impact_analysis():
    response = client.post("/api/impact-analysis", json={"question": "If I remove customer_id from users table, what breaks?"})
    assert response.status_code == 200
    assert response.json()["risk"] == "Critical"

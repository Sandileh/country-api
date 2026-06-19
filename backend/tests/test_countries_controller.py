from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_get_all_countries():

    response = client.get("/countries")

    assert response.status_code == 200

    data = response.json()

    assert isinstance(data, list)
    assert len(data) > 0


def test_get_country_by_name():

    response = client.get(
        "/countries/South Africa"
    )

    assert response.status_code == 200

    data = response.json()

    assert data["name"] == "South Africa"
    assert data["capital"] == "Pretoria"


def test_country_not_found():

    response = client.get(
        "/countries/Atlantis"
    )

    assert response.status_code == 404
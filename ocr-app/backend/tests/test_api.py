def test_health_check(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_get_vision_models(client):
    response = client.get("/api/v1/vision/models")
    assert response.status_code == 200
    assert ["qwen3-vl", "qwen3.5"] in response.json()

from unittest.mock import MagicMock, patch

from app.services.ocr import OCRService
from app.services.vision import VisionService


@patch("easyocr.Reader")
def test_ocr_load_model(mock_reader):
    service = OCRService()
    service.load_model()
    assert service.get_reader() is not None
    mock_reader.assert_called_once()


@patch("ollama.Client")
def test_vision_analyze_image(mock_ollama_client):
    mock_response = MagicMock()
    mock_response.message.content = "Detected text"
    mock_ollama_client.return_value.chat.return_value = mock_response

    service = VisionService()
    result = service.analyze_image(b"fake_image", "test prompt")

    assert result == "Detected text"
    mock_ollama_client.return_value.chat.assert_called_once()


@patch("ollama.Client")
def test_vision_get_models(mock_ollama_client):
    mock_response = MagicMock()
    model1 = MagicMock()
    model1.model = "qwen3-vl"
    model2 = MagicMock()
    model2.model = "qwen3.5"
    mock_response.models = [model1, model2]
    mock_ollama_client.return_value.list.return_value = mock_response

    service = VisionService()
    models = service.get_models()

    assert models == ["qwen3-vl", "qwen3.5"]
    mock_ollama_client.return_value.list.assert_called_once()

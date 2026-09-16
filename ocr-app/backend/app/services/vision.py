import logging

import ollama

from app.core.config import settings

logger = logging.getLogger(__name__)


class VisionService:
    _instance = None
    _client = None

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = VisionService()
        return cls._instance

    def __init__(self):
        # Initialize the client with the configured host
        self._client = ollama.Client(host=settings.OLLAMA_HOST)

    def get_models(self) -> list[str]:
        """
        Fetch available models from the local Ollama instance.
        """
        try:
            response = self._client.list()
            # Ollama's python client returns an object with a 'models' attribute
            if hasattr(response, "models"):
                models = [model.model for model in response.models]
            elif isinstance(response, dict) and "models" in response:
                models = [
                    model.get("name") for model in response["models"] if "name" in model
                ]
            else:
                models = []
            return models
        except Exception as e:
            logger.error(f"Failed to fetch models from Ollama: {e}")
            return []

    def analyze_image(self, image_bytes: bytes, prompt: str, model: str = None) -> str:
        """
        Analyze an image using the configured vision model.
        """
        target_model = model if model else settings.VISION_MODEL
        try:
            logger.info(
                f"""Sending image to Ollama ({target_model}) 
                with prompt: {prompt}"""
            )

            response = self._client.chat(
                model=target_model,
                messages=[{"role": "user", "content": prompt, "images": [image_bytes]}],
            )

            content = response.message.content
            logger.info("Ollama response received successfully.")
            return content

        except Exception as e:
            logger.error(f"Failed to analyze image with Ollama: {e}")
            raise e


vision_service = VisionService.get_instance()

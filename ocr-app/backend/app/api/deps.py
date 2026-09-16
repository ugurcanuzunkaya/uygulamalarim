from app.services.ocr import OCRService, ocr_service
from app.services.vision import VisionService, vision_service


def get_ocr_service() -> OCRService:
    return ocr_service


def get_vision_service() -> VisionService:
    return vision_service

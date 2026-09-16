from typing import Optional

from pydantic import BaseModel


class OCRResponse(BaseModel):
    text: str
    confidence: float


class VisionResponse(BaseModel):
    response: str


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool


class ErrorResponse(BaseModel):
    detail: str
    message: Optional[str] = None

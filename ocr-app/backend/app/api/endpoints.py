import logging

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile

from app.api.deps import get_ocr_service, get_vision_service
from app.api.schemas import (
    ErrorResponse,
    HealthResponse,
    OCRResponse,
    VisionResponse,
)
from app.core.config import settings
from app.services.ocr import OCRService
from app.services.vision import VisionService
from app.utils.image import preprocess_image

router = APIRouter()
logger = logging.getLogger(__name__)


OCR_FILE_PARAM = File(...)
OCR_SERVICE_PARAM = Depends(get_ocr_service)
VISION_SERVICE_PARAM = Depends(get_vision_service)


async def validate_file(file: UploadFile):
    """
    Validate file type and size.
    """
    if file.content_type not in settings.ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail=(
                f"File type {file.content_type} not allowed. "
                f"Supported types: {settings.ALLOWED_IMAGE_TYPES}"
            ),
        )

    # Note: For some server setups, f.size might not be available until read.
    # FastAPI/Starlette usually populates it for SpooledTemporaryFile.
    if file.size and file.size > settings.MAX_IMAGE_SIZE:
        raise HTTPException(
            status_code=400,
            detail=(
                f"File too large. Max size: {settings.MAX_IMAGE_SIZE / (1024 * 1024)}MB"
            ),
        )


@router.post(
    "/ocr", response_model=OCRResponse, responses={500: {"model": ErrorResponse}}
)
async def ocr_process(
    file: UploadFile = OCR_FILE_PARAM,
    ocr_service: OCRService = OCR_SERVICE_PARAM,
):
    reader = ocr_service.get_reader()
    if not reader:
        raise HTTPException(status_code=500, detail="OCR Engine not initialized")

    await validate_file(file)

    try:
        contents = await file.read()

        # Final size check post-read if metadata was missing
        if len(contents) > settings.MAX_IMAGE_SIZE:
            raise HTTPException(status_code=400, detail="File content exceeds max size")

        # Attempt preprocessing
        processed_img = preprocess_image(contents)

        # Use processed image if successful, otherwise raw bytes
        image_to_process = processed_img if processed_img is not None else contents

        results = reader.readtext(image_to_process, detail=1)
        extracted_text = " ".join([res[1] for res in results])

        avg_confidence = 0
        if results:
            avg_confidence = sum([res[2] for res in results]) / len(results)
            avg_confidence = round(avg_confidence * 100, 2)

        return OCRResponse(text=extracted_text, confidence=avg_confidence)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing image: {e}")
        raise HTTPException(status_code=500, detail=str(e)) from None


@router.get("/vision/models", response_model=list[str])
async def get_vision_models(vision_service: VisionService = VISION_SERVICE_PARAM):
    return vision_service.get_models()


@router.post(
    "/vision", response_model=VisionResponse, responses={500: {"model": ErrorResponse}}
)
async def vision_process(
    file: UploadFile = OCR_FILE_PARAM,
    prompt: str = Form("Describe this image"),
    model: str = Form(None),
    vision_service: VisionService = VISION_SERVICE_PARAM,
):
    await validate_file(file)

    try:
        contents = await file.read()
        if len(contents) > settings.MAX_IMAGE_SIZE:
            raise HTTPException(status_code=400, detail="File content exceeds max size")

        response = vision_service.analyze_image(contents, prompt, model)
        return VisionResponse(response=response)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error analyzing image: {e}")
        raise HTTPException(status_code=500, detail=str(e)) from None


@router.get("/health", response_model=HealthResponse)
def health_check(ocr_service: OCRService = OCR_SERVICE_PARAM):
    return HealthResponse(
        status="ok", model_loaded=ocr_service.get_reader() is not None
    )

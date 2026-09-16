import logging

import cv2
import numpy as np

logger = logging.getLogger(__name__)


def preprocess_image(image_bytes: bytes) -> np.ndarray | None:
    """
    Advanced preprocessing to improve OCR accuracy.
    Converts to grayscale and applies adaptive thresholding.
    """
    try:
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if img is None:
            raise ValueError("Could not decode image")

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        # OTSU thresholding often works well for identifying text regions
        _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

        return thresh
    except Exception as e:
        logger.warning(f"Preprocessing failed: {e}. Falling back to raw image.")
        return None

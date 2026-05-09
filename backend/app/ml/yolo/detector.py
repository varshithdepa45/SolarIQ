"""Lazy-loaded YOLOv8 model — single instance per worker."""
from functools import lru_cache

from app.core.config import settings


@lru_cache(maxsize=1)
def get_model():  # type: ignore[no-untyped-def]
    """TODO: from ultralytics import YOLO; return YOLO(settings.yolo_weights_path)."""
    _ = settings.yolo_weights_path
    raise NotImplementedError

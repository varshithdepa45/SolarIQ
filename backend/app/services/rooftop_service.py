"""Rooftop analysis pipeline — orchestrates upload → ML → score → persist."""


class RooftopService:
    """TODO:
    1. Upload image to Cloudinary.
    2. Run YOLOv8 segmentation (`app.ml.yolo`).
    3. Compute usable area + obstruction mask via OpenCV (`app.ml.vision`).
    4. Score suitability (`scoring_service`).
    5. Persist `RooftopAnalysis` row.
    """

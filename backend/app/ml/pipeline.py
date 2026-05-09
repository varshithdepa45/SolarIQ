"""High-level ML orchestration — chain detect → segment → measure → score."""


class RooftopMLPipeline:
    """TODO:
    1. detect()  — YOLO segmentation masks
    2. measure() — usable area in m² via OpenCV
    3. obstacles() — chimneys, vents, AC units
    4. summarise() — structured payload for `RooftopAnalysis.detection_payload`
    """

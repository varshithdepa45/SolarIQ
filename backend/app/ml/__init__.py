"""Computer-vision / ML modules.

Layout:
  yolo/   YOLOv8 rooftop segmentation (ultralytics)
  vision/ OpenCV post-processing (area, masks, obstructions)
  ocr/    Tesseract / PaddleOCR pipeline for bills

Kept isolated from FastAPI so models can be benchmarked / swapped
without touching the API layer.
"""

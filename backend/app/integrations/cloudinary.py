"""Cloudinary integration — image upload + signed URL generation."""
import cloudinary
import cloudinary.uploader

from app.core.config import settings

cloudinary.config(
    cloud_name=settings.cloudinary_cloud_name,
    api_key=settings.cloudinary_api_key,
    api_secret=settings.cloudinary_api_secret,
    secure=True,
)


class CloudinaryClient:
    def __init__(self) -> None:
        self.folder = settings.cloudinary_upload_folder

    def upload_image(self, file_bytes: bytes, *, public_id: str | None = None) -> dict:
        """TODO: wrap `cloudinary.uploader.upload` with retries + tagging."""
        raise NotImplementedError

"""Application settings — loaded from `.env` via pydantic-settings.

A single `settings` singleton is imported everywhere. Treat it as immutable.
"""
from functools import lru_cache
from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # --- App ---
    app_name: str = "HelioMind API"
    app_env: Literal["development", "staging", "production"] = "development"
    app_debug: bool = True
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    app_log_level: str = "INFO"

    # --- CORS ---
    cors_origins: str = "http://localhost:3000"

    # --- Database ---
    database_url: str = Field(
        default="postgresql+psycopg://heliomind:heliomind@localhost:5432/heliomind"
    )

    # --- Clerk ---
    clerk_secret_key: str = ""
    clerk_publishable_key: str = ""
    clerk_jwt_issuer: str = ""
    clerk_jwks_url: str = ""
    clerk_webhook_secret: str = ""

    # --- Cloudinary ---
    cloudinary_cloud_name: str = ""
    cloudinary_api_key: str = ""
    cloudinary_api_secret: str = ""
    cloudinary_upload_folder: str = "heliomind/rooftops"

    # --- Weather ---
    weather_provider: Literal["openweathermap", "open-meteo", "nasa-power"] = "openweathermap"
    openweather_api_key: str = ""

    # --- ML ---
    yolo_weights_path: str = "ml_weights/rooftop-yolov8n.pt"
    ocr_language: str = "eng"

    # --- Pricing ---
    price_per_watt_usd: float = 0.85
    default_system_lifetime_years: int = 25

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def is_production(self) -> bool:
        return self.app_env == "production"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

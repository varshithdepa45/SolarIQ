"""Weather provider adapter — switchable via `settings.weather_provider`."""
from app.core.config import settings


class WeatherClient:
    def __init__(self) -> None:
        self.provider = settings.weather_provider
        self.api_key = settings.openweather_api_key

    async def get_irradiance(self, lat: float, lon: float) -> dict:
        """TODO: provider-specific call → normalised payload."""
        raise NotImplementedError

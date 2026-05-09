"""Weather + irradiance lookups, used by the recommendation engine."""
from fastapi import APIRouter

router = APIRouter()


@router.get("/irradiance", summary="Fetch solar irradiance for a coordinate")
async def get_irradiance(lat: float, lon: float) -> dict[str, float | str]:
    """TODO — proxy to `integrations.weather_api`."""
    return {"status": "not-implemented", "lat": lat, "lon": lon}

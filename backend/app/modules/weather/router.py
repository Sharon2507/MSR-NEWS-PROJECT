
from fastapi import APIRouter, Query

from app.modules.weather import service
from app.modules.weather.schemas import (
    CurrentWeatherResponse,
    WeatherForecastResponse,
    WeatherLocation
)


router = APIRouter(
    prefix="/weather",
    tags=["Weather"]
)


@router.get("/location", response_model=WeatherLocation)
def search_location(
    city: str = Query(..., min_length=2)
):
    return service.get_location(city)


@router.get("/current", response_model=CurrentWeatherResponse)
def current_weather(
    city: str = Query(..., min_length=2)
):
    return service.get_current_weather(city)


@router.get("/forecast", response_model=WeatherForecastResponse)
def weather_forecast(
    city: str = Query(..., min_length=2)
):
    return service.get_weather_forecast(city)

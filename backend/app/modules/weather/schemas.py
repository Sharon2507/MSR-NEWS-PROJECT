
from pydantic import BaseModel
from typing import List, Optional


class WeatherLocation(BaseModel):
    city: str
    country: Optional[str] = None
    latitude: float
    longitude: float


class CurrentWeatherResponse(BaseModel):
    city: str
    country: Optional[str] = None
    temperature: float
    feels_like: Optional[float] = None
    humidity: int
    wind_speed: float
    weather_code: int
    weather_condition: str
    time: str


class DailyForecastItem(BaseModel):
    date: str
    temperature_max: float
    temperature_min: float
    weather_code: int
    weather_condition: str


class WeatherForecastResponse(BaseModel):
    city: str
    country: Optional[str] = None
    forecast: List[DailyForecastItem]

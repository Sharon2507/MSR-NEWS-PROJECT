
import httpx

from fastapi import HTTPException, status


GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
WEATHER_URL = "https://api.open-meteo.com/v1/forecast"


def get_weather_condition(code: int) -> str:
    """Convert WMO weather codes into readable descriptions."""

    weather_codes = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Fog",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        56: "Freezing drizzle",
        57: "Dense freezing drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        66: "Freezing rain",
        67: "Heavy freezing rain",
        71: "Slight snowfall",
        73: "Moderate snowfall",
        75: "Heavy snowfall",
        77: "Snow grains",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        85: "Slight snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with slight hail",
        99: "Thunderstorm with heavy hail"
    }

    return weather_codes.get(code, "Unknown weather condition")


def get_location(city: str):
    """Find city coordinates using Open-Meteo Geocoding API."""

    try:
        response = httpx.get(
            GEOCODING_URL,
            params={
                "name": city,
                "count": 1,
                "language": "en",
                "format": "json"
            },
            timeout=15.0
        )
        response.raise_for_status()

    except httpx.HTTPError:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to connect to location service"
        )

    data = response.json()
    locations = data.get("results", [])

    if not locations:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Location '{city}' not found"
        )

    location = locations[0]

    return {
        "city": location["name"],
        "country": location.get("country"),
        "latitude": location["latitude"],
        "longitude": location["longitude"]
    }


def get_current_weather(city: str):
    """Fetch current weather for a city."""

    location = get_location(city)

    try:
        response = httpx.get(
            WEATHER_URL,
            params={
                "latitude": location["latitude"],
                "longitude": location["longitude"],
                "current": (
                    "temperature_2m,"
                    "relative_humidity_2m,"
                    "apparent_temperature,"
                    "weather_code,"
                    "wind_speed_10m"
                ),
                "timezone": "auto"
            },
            timeout=15.0
        )
        response.raise_for_status()

    except httpx.HTTPError:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to fetch current weather"
        )

    data = response.json()
    current = data.get("current")

    if not current:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Current weather data is unavailable"
        )

    weather_code = current["weather_code"]

    return {
        "city": location["city"],
        "country": location["country"],
        "temperature": current["temperature_2m"],
        "feels_like": current["apparent_temperature"],
        "humidity": current["relative_humidity_2m"],
        "wind_speed": current["wind_speed_10m"],
        "weather_code": weather_code,
        "weather_condition": get_weather_condition(weather_code),
        "time": current["time"]
    }


def get_weather_forecast(city: str):
    """Fetch a 7-day weather forecast for a city."""

    location = get_location(city)

    try:
        response = httpx.get(
            WEATHER_URL,
            params={
                "latitude": location["latitude"],
                "longitude": location["longitude"],
                "daily": (
                    "weather_code,"
                    "temperature_2m_max,"
                    "temperature_2m_min"
                ),
                "forecast_days": 7,
                "timezone": "auto"
            },
            timeout=15.0
        )
        response.raise_for_status()

    except httpx.HTTPError:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to fetch weather forecast"
        )

    data = response.json()
    daily = data.get("daily")

    if not daily:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Weather forecast data is unavailable"
        )

    forecast = []

    for date, maximum, minimum, code in zip(
        daily["time"],
        daily["temperature_2m_max"],
        daily["temperature_2m_min"],
        daily["weather_code"]
    ):
        forecast.append({
            "date": date,
            "temperature_max": maximum,
            "temperature_min": minimum,
            "weather_code": code,
            "weather_condition": get_weather_condition(code)
        })

    return {
        "city": location["city"],
        "country": location["country"],
        "forecast": forecast
    }

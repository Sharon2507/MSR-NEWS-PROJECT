from pydantic import BaseModel
from typing import Optional


class LocationResponse(BaseModel):
    id: int
    name: str
    code: Optional[str] = None
    parent_id: Optional[int] = None


class LocationSearchResponse(BaseModel):
    id: int
    name: str
    type: str
    state: Optional[str] = None
    district: Optional[str] = None
    mandal: Optional[str] = None


class NearMeResponse(BaseModel):
    latitude: float
    longitude: float
    radius_km: float
    results: list[LocationSearchResponse]
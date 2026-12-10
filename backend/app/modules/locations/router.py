
from fastapi import APIRouter

from app.modules.locations import service

router = APIRouter(
    prefix="/locations",
    tags=["Locations"],
)


@router.get("/states")
def states():
    return service.get_states()


@router.get("/districts/{state_id}")
def districts(state_id: int):
    return service.get_districts(state_id)


@router.get("/constituencies/{district_id}")
def constituencies(district_id: int):
    return service.get_constituencies(district_id)


@router.get("/mandals/{district_id}")
def mandals(district_id: int):
    return service.get_mandals(district_id)


@router.get("/villages/{mandal_id}")
def villages(mandal_id: int):
    return service.get_villages(mandal_id)

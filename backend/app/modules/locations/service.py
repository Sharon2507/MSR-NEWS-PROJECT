
from app.modules.locations import repository


def get_states():
    return repository.get_states()


def get_districts(state_id: int):
    return repository.get_districts(state_id)


def get_constituencies(district_id: int):
    return repository.get_constituencies(district_id)


def get_mandals(district_id: int):
    return repository.get_mandals(district_id)


def get_villages(mandal_id: int):
    return repository.get_villages(mandal_id)

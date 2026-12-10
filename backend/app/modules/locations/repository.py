
# Temporary in-memory location data
# We will replace this with database queries and LGD data later.

STATES = [
    {
        "id": 1,
        "name": "Telangana",
        "code": "TG",
        "parent_id": None,
    },
    {
        "id": 2,
        "name": "Andhra Pradesh",
        "code": "AP",
        "parent_id": None,
    },
]

DISTRICTS = [
    {
        "id": 1,
        "name": "Hyderabad",
        "code": "HYD",
        "parent_id": 1,
    },
    {
        "id": 2,
        "name": "Rangareddy",
        "code": "RR",
        "parent_id": 1,
    },
]

CONSTITUENCIES = [
    {
        "id": 1,
        "name": "Charminar",
        "code": "CHM",
        "parent_id": 1,
    },
    {
        "id": 2,
        "name": "Jubilee Hills",
        "code": "JBH",
        "parent_id": 1,
    },
]

MANDALS = [
    {
        "id": 1,
        "name": "Shaikpet",
        "code": "SKP",
        "parent_id": 1,
    },
    {
        "id": 2,
        "name": "Khairatabad",
        "code": "KHB",
        "parent_id": 1,
    },
]

VILLAGES = [
    {
        "id": 1,
        "name": "Shaikpet",
        "code": "V001",
        "parent_id": 1,
    },
    {
        "id": 2,
        "name": "Tolichowki",
        "code": "V002",
        "parent_id": 1,
    },
]


def get_states():
    return STATES


def get_districts(state_id: int):
    return [
        district
        for district in DISTRICTS
        if district["parent_id"] == state_id
    ]


def get_constituencies(district_id: int):
    return [
        constituency
        for constituency in CONSTITUENCIES
        if constituency["parent_id"] == district_id
    ]


def get_mandals(district_id: int):
    return [
        mandal
        for mandal in MANDALS
        if mandal["parent_id"] == district_id
    ]


def get_villages(mandal_id: int):
    return [
        village
        for village in VILLAGES
        if village["parent_id"] == mandal_id
    ]

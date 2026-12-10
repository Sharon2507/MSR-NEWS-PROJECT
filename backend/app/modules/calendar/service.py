
from datetime import datetime
from uuid import UUID

from fastapi import HTTPException

from app.modules.calendar import mock_store
from app.modules.news.models import NewsStatus
from app.modules.news.repository import NewsRepository


# -----------------------------
# News Publishing Calendar
# -----------------------------

def create_news_schedule(
    news_id: UUID,
    scheduled_for: datetime,
    repository: NewsRepository
):
    # Check whether news exists
    news = repository.get_by_id(news_id)

    if not news:
        raise HTTPException(
            status_code=404,
            detail="News article not found"
        )

    # Check whether a schedule already exists
    existing = next(
        (
            item for item in mock_store.news_schedules
            if item["news_id"] == news_id
        ),
        None
    )

    if existing:
        raise HTTPException(
            status_code=409,
            detail="A schedule already exists for this news article"
        )

    schedule = {
        "id": mock_store.next_schedule_id,
        "news_id": news_id,
        "scheduled_for": scheduled_for,
        "status": "scheduled",
        "published_at": None
    }

    mock_store.news_schedules.append(schedule)
    mock_store.next_schedule_id += 1

    return schedule


def get_news_schedules():
    return sorted(
        mock_store.news_schedules,
        key=lambda item: item["scheduled_for"]
    )


def update_news_schedule(
    news_id: UUID,
    scheduled_for: datetime
):
    schedule = next(
        (
            item for item in mock_store.news_schedules
            if item["news_id"] == news_id
        ),
        None
    )

    if not schedule:
        raise HTTPException(
            status_code=404,
            detail="News schedule not found"
        )

    if schedule["status"] == "cancelled":
        raise HTTPException(
            status_code=400,
            detail="Cannot update a cancelled schedule"
        )

    schedule["scheduled_for"] = scheduled_for
    schedule["status"] = "scheduled"

    return schedule


def cancel_news_schedule(news_id: UUID):
    schedule = next(
        (
            item for item in mock_store.news_schedules
            if item["news_id"] == news_id
        ),
        None
    )

    if not schedule:
        raise HTTPException(
            status_code=404,
            detail="News schedule not found"
        )

    schedule["status"] = "cancelled"

    return schedule


# -----------------------------
# General Calendar Events
# -----------------------------

def validate_event_times(start_time: datetime, end_time: datetime):
    if (start_time.tzinfo is None) != (end_time.tzinfo is None):
        raise HTTPException(
            status_code=422,
            detail="Start time and end time must use the same timezone format"
        )

    if end_time <= start_time:
        raise HTTPException(
            status_code=422,
            detail="End time must be later than start time"
        )


def create_event(event_data):
    validate_event_times(
        event_data.start_time,
        event_data.end_time
    )

    event = {
        "id": mock_store.next_event_id,
        **event_data.model_dump(),
        "status": "scheduled"
    }

    mock_store.calendar_events.append(event)
    mock_store.next_event_id += 1

    return event


def get_events(
    start_date: datetime = None,
    end_date: datetime = None
):
    events = mock_store.calendar_events

    if start_date and end_date:
        if (start_date.tzinfo is None) != (end_date.tzinfo is None):
            raise HTTPException(
                status_code=422,
                detail="Date filters must use the same timezone format"
            )

        if end_date <= start_date:
            raise HTTPException(
                status_code=422,
                detail="End date must be later than start date"
            )

        events = [
            event for event in events
            if event["start_time"] < end_date
            and event["end_time"] > start_date
        ]

    elif start_date:
        events = [
            event for event in events
            if event["end_time"] > start_date
        ]

    elif end_date:
        events = [
            event for event in events
            if event["start_time"] < end_date
        ]

    return sorted(
        events,
        key=lambda item: item["start_time"]
    )


def get_event(event_id: int):
    event = next(
        (
            item for item in mock_store.calendar_events
            if item["id"] == event_id
        ),
        None
    )

    if not event:
        raise HTTPException(
            status_code=404,
            detail="Calendar event not found"
        )

    return event


def update_event(event_id: int, event_data):
    event = get_event(event_id)

    update_data = event_data.model_dump(exclude_unset=True)

    new_start = update_data.get("start_time", event["start_time"])
    new_end = update_data.get("end_time", event["end_time"])

    validate_event_times(new_start, new_end)

    event.update(update_data)

    return event


def delete_event(event_id: int):
    event = get_event(event_id)

    mock_store.calendar_events.remove(event)

    return {
        "message": "Calendar event deleted successfully"
    }


# -----------------------------
# Combined Calendar Overview
# -----------------------------

def get_calendar_overview():
    return {
        "news_schedules": get_news_schedules(),
        "events": get_events()
    }

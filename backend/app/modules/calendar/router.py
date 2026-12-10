
from datetime import datetime
from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Query

from app.database.session import get_db
from sqlalchemy.orm import Session
from fastapi import Depends

from app.modules.calendar import service
from app.modules.calendar.schemas import (
    NewsScheduleCreate,
    NewsScheduleUpdate,
    NewsScheduleResponse,
    CalendarEventCreate,
    CalendarEventUpdate,
    CalendarEventResponse,
    CalendarOverviewResponse
)

from app.modules.news.repository import NewsRepository

router = APIRouter(
    prefix="/calendar",
    tags=["Calendar"]
)


# News Publishing Calendar

@router.post(
    "/news/schedule",
    response_model=NewsScheduleResponse,
    status_code=201
)
def create_news_schedule(
    data: NewsScheduleCreate,
    db: Session = Depends(get_db)
):
    repository = NewsRepository(db)
    return service.create_news_schedule(
        data.news_id,
        data.scheduled_for,
        repository
    )


@router.get(
    "/news",
    response_model=List[NewsScheduleResponse]
)
def get_news_calendar():
    return service.get_news_schedules()


@router.put(
    "/news/{news_id}/schedule",
    response_model=NewsScheduleResponse
)
def update_news_schedule(
    news_id: UUID,
    data: NewsScheduleUpdate
):
    return service.update_news_schedule(
        news_id,
        data.scheduled_for
    )


@router.delete("/news/{news_id}/schedule")
def cancel_news_schedule(news_id: UUID):
    return service.cancel_news_schedule(news_id)


# General Calendar Events

@router.post(
    "/events",
    response_model=CalendarEventResponse,
    status_code=201
)
def create_calendar_event(data: CalendarEventCreate):
    return service.create_event(data)


@router.get(
    "/events",
    response_model=List[CalendarEventResponse]
)
def get_calendar_events(
    start_date: Optional[datetime] = Query(None),
    end_date: Optional[datetime] = Query(None)
):
    return service.get_events(start_date, end_date)


@router.get(
    "/events/{event_id}",
    response_model=CalendarEventResponse
)
def get_calendar_event(event_id: int):
    return service.get_event(event_id)


@router.put(
    "/events/{event_id}",
    response_model=CalendarEventResponse
)
def update_calendar_event(
    event_id: int,
    data: CalendarEventUpdate
):
    return service.update_event(event_id, data)


@router.delete("/events/{event_id}")
def delete_calendar_event(event_id: int):
    return service.delete_event(event_id)


# Combined Calendar Overview

@router.get(
    "/overview",
    response_model=CalendarOverviewResponse
)
def get_calendar_overview():
    return service.get_calendar_overview()

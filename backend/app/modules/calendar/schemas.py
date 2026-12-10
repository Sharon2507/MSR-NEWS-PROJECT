
from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, Field, ConfigDict



from uuid import UUID

# News Publishing Calendar

class NewsScheduleCreate(BaseModel):
    news_id: UUID
    scheduled_for: datetime


class NewsScheduleUpdate(BaseModel):
    scheduled_for: datetime


class NewsScheduleResponse(BaseModel):
    id: int
    news_id: UUID
    scheduled_for: datetime
    status: str
    published_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)



# General Calendar Events

class CalendarEventCreate(BaseModel):
    title: str = Field(..., min_length=2, max_length=255)
    description: Optional[str] = None
    start_time: datetime
    end_time: datetime
    location: Optional[str] = None
    is_all_day: bool = False


class CalendarEventUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=255)
    description: Optional[str] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    location: Optional[str] = None
    is_all_day: Optional[bool] = None
    status: Optional[str] = None


class CalendarEventResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    start_time: datetime
    end_time: datetime
    location: Optional[str] = None
    is_all_day: bool
    status: str

    model_config = ConfigDict(from_attributes=True)


# Calendar Overview

class CalendarOverviewResponse(BaseModel):
    news_schedules: List[NewsScheduleResponse]
    events: List[CalendarEventResponse]

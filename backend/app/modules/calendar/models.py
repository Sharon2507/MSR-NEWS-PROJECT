from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    Boolean,
    ForeignKey,
    Uuid,
)
from sqlalchemy.sql import func

from app.database.base import Base


class NewsSchedule(Base):
    __tablename__ = "calendar_news_schedules"

    id = Column(Integer, primary_key=True, index=True)

    news_id = Column(
        Uuid(as_uuid=True),
        ForeignKey("news.id", ondelete="CASCADE"),
        nullable=False,
        unique=True,
        index=True,
    )

    scheduled_for = Column(DateTime(timezone=True), nullable=False)
    status = Column(String(30), default="scheduled", nullable=False)
    published_at = Column(DateTime(timezone=True), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class CalendarEvent(Base):
    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)

    start_time = Column(DateTime(timezone=True), nullable=False)
    end_time = Column(DateTime(timezone=True), nullable=False)

    location = Column(String(255), nullable=True)
    is_all_day = Column(Boolean, default=False, nullable=False)

    status = Column(String(30), default="active", nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
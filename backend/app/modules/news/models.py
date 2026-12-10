
import uuid
from enum import Enum
from datetime import datetime, timezone

from sqlalchemy import (
    Boolean,
    DateTime,
    Enum as SQLEnum,
    Integer,
    String,
    Text,
    JSON,
    Uuid,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class NewsStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"


class News(Base):
    __tablename__ = "news"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )

    title: Mapped[str] = mapped_column(
        String(300), nullable=False
    )
    slug: Mapped[str] = mapped_column(
        String(350), unique=True, index=True, nullable=False
    )
    summary: Mapped[str | None] = mapped_column(
        Text, nullable=True
    )
    content: Mapped[str] = mapped_column(
        Text, nullable=False
    )

    category_id: Mapped[uuid.UUID | None] = mapped_column(
        Uuid(as_uuid=True), nullable=True
    )
    reporter_id: Mapped[uuid.UUID | None] = mapped_column(
        Uuid(as_uuid=True), nullable=True
    )
    district_id: Mapped[uuid.UUID | None] = mapped_column(
        Uuid(as_uuid=True), nullable=True
    )

    thumbnail_url: Mapped[str | None] = mapped_column(
        String(500), nullable=True
    )

    tags: Mapped[list] = mapped_column(
        JSON, default=list, nullable=False
    )

    status: Mapped[NewsStatus] = mapped_column(
        SQLEnum(NewsStatus, name="news_status"),
        default=NewsStatus.DRAFT,
        nullable=False,
    )

    is_featured: Mapped[bool] = mapped_column(
        Boolean, default=False, nullable=False
    )
    is_breaking: Mapped[bool] = mapped_column(
        Boolean, default=False, nullable=False
    )

    views: Mapped[int] = mapped_column(
        Integer, default=0, nullable=False
    )

    published_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

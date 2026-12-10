from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# Request schema for creating news
class NewsCreate(BaseModel):
    title: str
    slug: str
    summary: str | None = None
    content: str

    category_id: UUID | None = None
    reporter_id: UUID | None = None
    district_id: UUID | None = None

    thumbnail_url: str | None = None
    tags: list[str] = Field(default_factory=list)

    is_featured: bool = False
    is_breaking: bool = False


# Request schema for updating news
class NewsUpdate(BaseModel):
    title: str | None = None
    slug: str | None = None
    summary: str | None = None
    content: str | None = None

    category_id: UUID | None = None
    reporter_id: UUID | None = None
    district_id: UUID | None = None

    thumbnail_url: str | None = None
    tags: list[str] | None = None

    is_featured: bool | None = None
    is_breaking: bool | None = None


# Response schema for one news article
class NewsResponse(BaseModel):
    id: UUID
    title: str
    slug: str
    summary: str | None
    content: str

    category_id: UUID | None
    reporter_id: UUID | None
    district_id: UUID | None

    thumbnail_url: str | None
    tags: list[str]

    status: str
    is_featured: bool
    is_breaking: bool
    views: int

    published_at: datetime | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Response schema for paginated news
class NewsListResponse(BaseModel):
    total: int
    page: int
    limit: int
    items: list[NewsResponse]
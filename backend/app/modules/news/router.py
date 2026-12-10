from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.modules.news.repository import NewsRepository
from app.modules.news.service import NewsService
from app.modules.news.schemas import (
    NewsCreate,
    NewsUpdate,
    NewsResponse,
    NewsListResponse,
)


router = APIRouter(
    prefix="/news",
    tags=["News"],
)


def get_news_service(
    db: Session = Depends(get_db),
) -> NewsService:
    repository = NewsRepository(db)
    return NewsService(repository)


# Create news
@router.post(
    "/",
    response_model=NewsResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_news(
    data: NewsCreate,
    service: NewsService = Depends(get_news_service),
):
    try:
        return service.create_news(data)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        )


# Get paginated news
@router.get("/", response_model=NewsListResponse)
def get_news_list(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    service: NewsService = Depends(get_news_service),
):
    return service.get_news_list(page=page, limit=limit)


# Get latest published news
@router.get("/latest", response_model=list[NewsResponse])
def get_latest_news(
    limit: int = Query(10, ge=1, le=100),
    service: NewsService = Depends(get_news_service),
):
    return service.get_latest_news(limit=limit)


# Get headlines
@router.get("/headlines", response_model=list[NewsResponse])
def get_headlines(
    limit: int = Query(5, ge=1, le=50),
    service: NewsService = Depends(get_news_service),
):
    return service.get_headlines(limit=limit)


# Get news by ID
@router.get("/{news_id}", response_model=NewsResponse)
def get_news(
    news_id: UUID,
    service: NewsService = Depends(get_news_service),
):
    news = service.get_news(news_id)

    if not news:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="News not found",
        )

    return news


# Update news
@router.put("/{news_id}", response_model=NewsResponse)
def update_news(
    news_id: UUID,
    data: NewsUpdate,
    service: NewsService = Depends(get_news_service),
):
    news = service.update_news(news_id, data)

    if not news:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="News not found",
        )

    return news


# Publish news
@router.patch("/{news_id}/publish", response_model=NewsResponse)
def publish_news(
    news_id: UUID,
    service: NewsService = Depends(get_news_service),
):
    news = service.publish_news(news_id)

    if not news:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="News not found",
        )

    return news


# Delete news
@router.delete("/{news_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_news(
    news_id: UUID,
    service: NewsService = Depends(get_news_service),
):
    deleted = service.delete_news(news_id)

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="News not found",
        )

    return None
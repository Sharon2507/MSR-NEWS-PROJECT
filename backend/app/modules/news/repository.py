
from uuid import UUID

from sqlalchemy import select, func
from sqlalchemy.orm import Session

from app.modules.news.models import News, NewsStatus


class NewsRepository:

    def __init__(self, db: Session):
        self.db = db

    # Create news
    def create(self, news: News) -> News:
        self.db.add(news)
        self.db.commit()
        self.db.refresh(news)
        return news

    # Get news by ID
    def get_by_id(self, news_id: UUID) -> News | None:
        result = self.db.execute(
            select(News).where(News.id == news_id)
        )
        return result.scalar_one_or_none()

    # Get news by slug
    def get_by_slug(self, slug: str) -> News | None:
        result = self.db.execute(
            select(News).where(News.slug == slug)
        )
        return result.scalar_one_or_none()

    # Get all news
    def get_all(self, page: int = 1, limit: int = 10) -> list[News]:
        offset = (page - 1) * limit

        result = self.db.execute(
            select(News)
            .order_by(News.created_at.desc())
            .offset(offset)
            .limit(limit)
        )
        return list(result.scalars().all())

    # Count news
    def count(self) -> int:
        result = self.db.execute(
            select(func.count()).select_from(News)
        )
        return result.scalar_one()

    # Latest published news
    def get_latest(self, limit: int = 10) -> list[News]:
        result = self.db.execute(
            select(News)
            .where(News.status == NewsStatus.PUBLISHED)
            .order_by(News.published_at.desc())
            .limit(limit)
        )
        return list(result.scalars().all())

    # Headlines
    def get_headlines(self, limit: int = 5) -> list[News]:
        result = self.db.execute(
            select(News)
            .where(News.status == NewsStatus.PUBLISHED)
            .order_by(
                News.is_featured.desc(),
                News.published_at.desc()
            )
            .limit(limit)
        )
        return list(result.scalars().all())

    # Update news
    def update(self, news: News) -> News:
        self.db.commit()
        self.db.refresh(news)
        return news

    # Delete news
    def delete(self, news: News) -> None:
        self.db.delete(news)
        self.db.commit()

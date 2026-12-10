from datetime import datetime, timezone
from uuid import UUID

from app.modules.news.models import News, NewsStatus
from app.modules.news.schemas import NewsCreate, NewsUpdate
from app.modules.news.repository import NewsRepository


class NewsService:

    def __init__(self, repository: NewsRepository):
        self.repository = repository

    # Create news
    def create_news(self, data: NewsCreate) -> News:
        print("DEBUG - Incoming slug:", repr(data.slug))
        
        existing = self.repository.get_by_slug(data.slug)
        print("DEBUG - Existing article:", existing)
        
        if existing:
            raise ValueError("News with this slug already exists")

        news = News(
            **data.model_dump(),
            status=NewsStatus.DRAFT,
        )

        return self.repository.create(news)

    # Get news by ID
    def get_news(self, news_id: UUID) -> News | None:
        return self.repository.get_by_id(news_id)

    # Get paginated news
    def get_news_list(self, page: int = 1, limit: int = 10):
        items = self.repository.get_all(page, limit)
        total = self.repository.count()

        return {
            "total": total,
            "page": page,
            "limit": limit,
            "items": items,
        }

    # Get latest news
    def get_latest_news(self, limit: int = 10):
        return self.repository.get_latest(limit)

    # Get headlines
    def get_headlines(self, limit: int = 5):
        return self.repository.get_headlines(limit)

    # Update news
    def update_news(
        self,
        news_id: UUID,
        data: NewsUpdate,
    ) -> News | None:

        news = self.repository.get_by_id(news_id)

        if not news:
            return None

        update_data = data.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(news, field, value)

        return self.repository.update(news)

    # Publish news
    def publish_news(self, news_id: UUID) -> News | None:
        news = self.repository.get_by_id(news_id)

        if not news:
            return None

        news.status = NewsStatus.PUBLISHED
        news.published_at = datetime.now(timezone.utc)

        return self.repository.update(news)

    # Delete news
    def delete_news(self, news_id: UUID) -> bool:
        news = self.repository.get_by_id(news_id)

        if not news:
            return False

        self.repository.delete(news)
        return True
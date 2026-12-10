
from uuid import UUID

from app.modules.news.models import News, NewsStatus
from app.modules.news.repository import NewsRepository


# Get published news only
def get_published_news(repository: NewsRepository):
    return repository.get_latest(limit=100)


# Home Feed
def get_home_feed(repository: NewsRepository):
    return get_published_news(repository)


# Local Feed
def get_local_feed(
    district_id: UUID,
    repository: NewsRepository
):
    return [
        news for news in get_published_news(repository)
        if news.district_id == district_id
    ]


# Breaking News Feed
def get_breaking_feed(repository: NewsRepository):
    return [
        news for news in get_published_news(repository)
        if news.is_breaking is True
    ]


# Trending News Feed
def get_trending_feed(repository: NewsRepository):
    return get_published_news(repository)

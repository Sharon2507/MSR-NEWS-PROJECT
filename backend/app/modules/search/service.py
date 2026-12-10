
from sqlalchemy.orm import Session

from app.modules.news.models import News
from app.modules.search.schemas import SearchResultItem


def search_news(
    db: Session,
    q: str = None,
    category: str = None,
    location: str = None,
    page: int = 1,
    limit: int = 20
):
    # Start with published news only
    query = db.query(News).filter(
        News.status == "published"
    )

    # Search headline and description
    if q and q.strip():
        keyword = f"%{q.strip()}%"
        query = query.filter(
            (News.title.ilike(keyword)) |
            (News.description.ilike(keyword))
        )

    # Filter by category
    if category and category.strip():
        query = query.filter(
            News.category.ilike(category.strip())
        )

    # Filter by location
    if location and location.strip():
        query = query.filter(
            News.location.ilike(f"%{location.strip()}%")
        )

    # Get total matching records
    total = query.count()

    # Apply pagination
    news_items = (
        query.order_by(News.created_at.desc())
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    # Convert database records into response items
    results = [
        SearchResultItem(
            id=str(news.id),
            title=news.title,
            description=news.description,
            result_type="news",
            url=f"/news/{news.id}"
        )
        for news in news_items
    ]

    return total, results

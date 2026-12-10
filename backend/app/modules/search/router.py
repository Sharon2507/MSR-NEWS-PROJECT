
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.modules.search import service
from app.modules.search.schemas import SearchPaginationResponse


router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get("/", response_model=SearchPaginationResponse)
def search_news(
    q: str = None,
    category: str = None,
    location: str = None,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    total, results = service.search_news(
        db=db,
        q=q,
        category=category,
        location=location,
        page=page,
        limit=limit
    )

    return {
        "query": q or "",
        "page": page,
        "limit": limit,
        "total": total,
        "results": results
    }

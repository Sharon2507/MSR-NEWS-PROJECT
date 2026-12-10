
from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.modules.news.repository import NewsRepository
from app.modules.feed import service

router = APIRouter(
    prefix="/feed",
    tags=["Feed"]
)


@router.get("/home")
def home_feed(db: Session = Depends(get_db)):
    repository = NewsRepository(db)
    return service.get_home_feed(repository)


@router.get("/local")
def local_feed(
    district_id: UUID,
    db: Session = Depends(get_db)
):
    repository = NewsRepository(db)
    return service.get_local_feed(district_id, repository)


@router.get("/breaking")
def breaking_feed(db: Session = Depends(get_db)):
    repository = NewsRepository(db)
    return service.get_breaking_feed(repository)


@router.get("/trending")
def trending_feed(db: Session = Depends(get_db)):
    repository = NewsRepository(db)
    return service.get_trending_feed(repository)

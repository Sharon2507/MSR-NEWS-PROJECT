
from uuid import UUID

from sqlalchemy import select, func
from sqlalchemy.orm import Session

from app.modules.categories.models import Category


class CategoryRepository:

    def __init__(self, db: Session):
        self.db = db

    # Create category
    def create(self, category: Category) -> Category:
        self.db.add(category)
        self.db.commit()
        self.db.refresh(category)
        return category

    # Get category by ID
    def get_by_id(self, category_id: UUID) -> Category | None:
        result = self.db.execute(
            select(Category).where(Category.id == category_id)
        )
        return result.scalar_one_or_none()

    # Get category by name
    def get_by_name(self, name: str) -> Category | None:
        result = self.db.execute(
            select(Category).where(Category.name == name)
        )
        return result.scalar_one_or_none()

    # Get category by slug
    def get_by_slug(self, slug: str) -> Category | None:
        result = self.db.execute(
            select(Category).where(Category.slug == slug)
        )
        return result.scalar_one_or_none()

    # Get all categories
    def get_all(
        self,
        page: int = 1,
        limit: int = 10
    ) -> list[Category]:

        offset = (page - 1) * limit

        result = self.db.execute(
            select(Category)
            .order_by(Category.created_at.desc())
            .offset(offset)
            .limit(limit)
        )

        return list(result.scalars().all())

    # Count categories
    def count(self) -> int:
        result = self.db.execute(
            select(func.count()).select_from(Category)
        )
        return result.scalar_one()

    # Update category
    def update(self, category: Category) -> Category:
        self.db.commit()
        self.db.refresh(category)
        return category

    # Delete category
    def delete(self, category: Category) -> None:
        self.db.delete(category)
        self.db.commit()

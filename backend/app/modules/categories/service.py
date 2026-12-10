
from uuid import UUID

from app.modules.categories.models import Category
from app.modules.categories.schemas import CategoryCreate, CategoryUpdate
from app.modules.categories.repository import CategoryRepository


class CategoryService:

    def __init__(self, repository: CategoryRepository):
        self.repository = repository

    # Create category
    def create_category(self, data: CategoryCreate) -> Category:

        existing_name = self.repository.get_by_name(data.name)

        if existing_name:
            raise ValueError("Category name already exists")

        existing_slug = self.repository.get_by_slug(data.slug)

        if existing_slug:
            raise ValueError("Category slug already exists")

        category = Category(**data.model_dump())

        return self.repository.create(category)

    # Get category by ID
    def get_category(self, category_id: UUID) -> Category | None:
        return self.repository.get_by_id(category_id)

    # Get all categories
    def get_category_list(self, page: int = 1, limit: int = 10):
        items = self.repository.get_all(page, limit)
        total = self.repository.count()

        return {
            "total": total,
            "page": page,
            "limit": limit,
            "items": items,
        }

    # Update category
    def update_category(
        self,
        category_id: UUID,
        data: CategoryUpdate,
    ) -> Category | None:

        category = self.repository.get_by_id(category_id)

        if not category:
            return None

        update_data = data.model_dump(exclude_unset=True)

        if "name" in update_data:
            existing = self.repository.get_by_name(update_data["name"])

            if existing and existing.id != category_id:
                raise ValueError("Category name already exists")

        if "slug" in update_data:
            existing = self.repository.get_by_slug(update_data["slug"])

            if existing and existing.id != category_id:
                raise ValueError("Category slug already exists")

        for field, value in update_data.items():
            setattr(category, field, value)

        return self.repository.update(category)

    # Delete category
    def delete_category(self, category_id: UUID) -> bool:

        category = self.repository.get_by_id(category_id)

        if not category:
            return False

        self.repository.delete(category)

        return True

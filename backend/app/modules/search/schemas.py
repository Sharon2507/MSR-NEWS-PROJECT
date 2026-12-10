
from pydantic import BaseModel, Field
from typing import Optional, List, Any


class SearchResultItem(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    result_type: str
    url: Optional[str] = None


class SearchResults(BaseModel):
    news: List[SearchResultItem] = Field(default_factory=list)
    reporters: List[SearchResultItem] = Field(default_factory=list)
    locations: List[SearchResultItem] = Field(default_factory=list)


class GlobalSearchResponse(BaseModel):
    query: str
    total: int
    results: SearchResults


class SearchPaginationResponse(BaseModel):
    query: str
    page: int
    limit: int
    total: int
    results: List[SearchResultItem]

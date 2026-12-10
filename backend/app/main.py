
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.base import Base
from app.database.session import engine

from app.modules.users import models
from app.modules.auth.routes import router as auth_router, otp_router
from app.modules.locations.router import router as locations_router
from app.modules.users.router import router as users_router
from app.modules.mock.routes import router as mock_router
from app.modules.reporters.router import router as reporter_router

from app.modules.news.router import router as news_router
from app.modules.news import models as news_models
from app.modules.categories import models as category_models
from app.modules.categories.router import router as categories_router

# Feed API
from app.modules.feed.router import router as feed_router

# Weather API
from app.modules.weather.router import router as weather_router

# Search API
from app.modules.search.router import router as search_router

# Submissions API
from app.modules.submissions.router import router as submissions_router

# Calendar API
from app.modules.calendar.router import router as calendar_router

# Calendar models
from app.modules.calendar import models as calendar_models



app = FastAPI(
    title="MSR News Backend",
    description="MSR Telugu News Backend API",
    version="1.0.0"
)

@app.get("/")
def root():
    return {
        "message": "MSR News Backend is running successfully"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "MSR News Backend"
    }
# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

app.include_router(auth_router)
app.include_router(otp_router)
app.include_router(locations_router)
app.include_router(users_router)
app.include_router(mock_router)
app.include_router(reporter_router)
app.include_router(news_router)
app.include_router(categories_router)
# Feed API
app.include_router(feed_router, prefix="/api/v1")

# Weather API
app.include_router(weather_router, prefix="/api/v1")

# Search API
app.include_router(search_router, prefix="/api/v1")

# Submissions API
app.include_router(submissions_router, prefix="/api/v1")

# Calendar API
app.include_router(calendar_router, prefix="/api/v1")

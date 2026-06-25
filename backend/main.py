from fastapi import FastAPI
from app.api.home import router as home_router

app = FastAPI(
    title="CloudSentinel AI",
    version="1.0.0"
)

app.include_router(home_router)
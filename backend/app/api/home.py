from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def home():
    return {
        "project": "CloudSentinel AI",
        "status": "Running",
        "version": "1.0.0"
    }


@router.get("/health")
def health():
    return {
        "status": "Healthy"
    }
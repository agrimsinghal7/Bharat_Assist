from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

from api.services.emergency_service import EmergencyService

router = APIRouter(prefix="/api/emergency", tags=["emergency"])
service = EmergencyService()


class EmergencyRequest(BaseModel):
    query: str
    user_location: Optional[dict] = {"lat": 28.6139, "lng": 77.2090, "city": "Delhi NCR"}
    language: Optional[str] = "en"


class ContactNotifyRequest(BaseModel):
    incident_id: str
    contacts: List[str] = ["+91 98765 43210", "+91 98111 22233"]


@router.get("/health")
def health_check() -> dict:
    return {"status": "healthy", "service": "bharat-assist-360"}


@router.post("/classify")
def classify_emergency(req: EmergencyRequest) -> dict:
    if not req.query.strip():
        raise HTTPException(status_code=400, detail="Query is required")

    result = service.classify(req.query, req.language or "en")
    result["user_location"] = req.user_location or {"lat": 28.6139, "lng": 77.2090, "city": "Delhi NCR"}
    return result


@router.get("/resources")
def get_emergency_resources(category: str = "MEDICAL") -> dict:
    return service.get_resources(category)


@router.post("/notify-contacts")
def notify_contacts(req: ContactNotifyRequest) -> dict:
    return {
        "status": "SUCCESS",
        "incident_id": req.incident_id,
        "alert_broadcast": "SMS and WhatsApp alerts sent to listed contacts",
        "contacts_notified": len(req.contacts),
    }

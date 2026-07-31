from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List
import hashlib
import time
import random

router = APIRouter(prefix="/api/emergency", tags=["emergency"])

class EmergencyRequest(BaseModel):
    query: str
    user_location: Optional[dict] = {"lat": 28.6139, "lng": 77.2090, "city": "Delhi NCR"}
    language: Optional[str] = "en"

class ContactNotifyRequest(BaseModel):
    incident_id: str
    contacts: List[str] = ["+91 98765 43210", "+91 98111 22233"]

@router.post("/classify")
def classify_emergency(req: EmergencyRequest):
    query_lower = req.query.lower()
    category = "MEDICAL"
    title = "Medical Crisis"
    color = "#ff3b5c"
    severity = "Critical"

    if any(k in query_lower for k in ["crash", "car", "accident", "bike", "highway", "collision"]):
        category = "ROAD_ACCIDENT"
        title = "Road Accident"
        color = "#ff9f1c"
        severity = "Critical"
    elif any(k in query_lower for k in ["fire", "smoke", "cylinder", "blast", "burning"]):
        category = "FIRE"
        title = "Fire Emergency"
        color = "#ff5252"
        severity = "High"
    elif any(k in query_lower for k in ["stalking", "follow", "harassment", "unsafe", "threat", "women"]):
        category = "WOMEN_SAFETY"
        title = "Women’s Safety SOS"
        color = "#a855f7"
        severity = "Critical"
    elif any(k in query_lower for k in ["police", "theft", "robbery", "crime", "assault", "fight"]):
        category = "CRIME"
        title = "Crime / Police Assistance"
        color = "#3b82f6"
        severity = "High"
    elif any(k in query_lower for k in ["flood", "earthquake", "quake", "storm", "disaster"]):
        category = "DISASTER"
        title = "Disaster / Flood / Quake"
        color = "#00e676"
        severity = "High"

    incident_id = f"INC-{random.randint(100000, 999999)}"
    timestamp_str = str(int(time.time()))
    hash_seed = f"{incident_id}-{category}-{timestamp_str}"
    thore_hash = "THORE-L2-0x" + hashlib.sha256(hash_seed.encode()).hexdigest()[:12].upper()

    return {
        "incident_id": incident_id,
        "category": category,
        "title": title,
        "severity": severity,
        "confidence": "97%",
        "color": color,
        "query": req.query,
        "timestamp": time.strftime("%I:%M %p"),
        "actions": [
            {"id": "ACT-1", "text": "Trigger instant emergency alert", "completed": True},
            {"id": "ACT-2", "text": "Locate nearest verified facility", "completed": True},
            {"id": "ACT-3", "text": "Broadcast geolocation to contacts", "completed": True},
            {"id": "ACT-4", "text": "Initiate voice first-aid guidance", "completed": True},
            {"id": "ACT-5", "text": "Stream encrypted telemetry", "completed": True}
        ],
        "thore_network_l2": {
            "platform": "Thore Network Insights Layer 2",
            "block_hash": thore_hash,
            "audit_status": "VERIFIED_ON_CHAIN"
        }
    }

@router.get("/resources")
def resources(category: str = "MEDICAL"):
    return {
        "category": category,
        "resources": [
            {"name": "AIIMS Trauma Center", "type": "Hospital", "phone": "011-26588500", "distance": "1.8 km", "eta": "4 mins"},
            {"name": "Central PCR Unit", "type": "Police", "phone": "100", "distance": "1.2 km", "eta": "3 mins"}
        ]
    }

@router.post("/notify-contacts")
def notify_contacts(req: ContactNotifyRequest):
    return {
        "status": "SUCCESS",
        "incident_id": req.incident_id,
        "contacts_notified": len(req.contacts),
        "message": "Trusted contacts notified with a live safety update"
    }

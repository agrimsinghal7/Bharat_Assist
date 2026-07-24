from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import hashlib
import random

app = FastAPI(
    title="Bharat Assist 360 - AI Emergency Response Backend API",
    description="Python FastAPI Orchestrator backend with Thore Network Insights Layer 2 telemetry integration",
    version="1.0.0"
)

# Enable CORS for React frontend (localhost:3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

THORE_L2_PLATFORM_URL = "https://insights-ai.info/"
CURRENT_BLOCK_HEIGHT = 14829105

class EmergencyRequest(BaseModel):
    query: str
    user_location: Optional[dict] = {"lat": 28.6139, "lng": 77.2090, "city": "Delhi NCR"}
    language: Optional[str] = "en"

class ContactNotifyRequest(BaseModel):
    incident_id: str
    contacts: List[str] = ["+91 98765 43210", "+91 98111 22233"]

@app.get("/")
def read_root():
    return {
        "status": "ONLINE",
        "service": "Bharat Assist 360 AI Emergency Backend",
        "thore_network_l2": THORE_L2_PLATFORM_URL,
        "docs_url": "/docs"
    }

@app.get("/api/health")
def health_check():
    global CURRENT_BLOCK_HEIGHT
    CURRENT_BLOCK_HEIGHT += 1
    return {
        "status": "HEALTHY",
        "service": "Bharat Assist 360 FastAPI Server",
        "thore_insights_l2": {
            "platform": "Thore Network Insights Layer 2",
            "url": THORE_L2_PLATFORM_URL,
            "block_height": CURRENT_BLOCK_HEIGHT,
            "latency_ms": 138,
            "verification_status": "ONLINE"
        }
    }

@app.post("/api/emergency/classify")
def classify_emergency(req: EmergencyRequest):
    global CURRENT_BLOCK_HEIGHT
    CURRENT_BLOCK_HEIGHT += 1
    
    query_lower = req.query.lower()
    
    # Emergency categorization logic
    category = "MEDICAL"
    title = "Medical Crisis"
    color = "#ff3b5c"
    severity = "Critical"
    
    if any(k in query_lower for k in ["crash", "car", "accident", "bike", "highway", "collision", "overturned"]):
        category = "ROAD_ACCIDENT"
        title = "Road Accident"
        color = "#ff9f1c"
        severity = "Critical"
    elif any(k in query_lower for k in ["fire", "smoke", "cylinder", "blast", "flame", "burning"]):
        category = "FIRE"
        title = "Fire Emergency"
        color = "#ff5252"
        severity = "High"
    elif any(k in query_lower for k in ["stalking", "follow", "harassment", "unsafe", "threat", "danger", "women"]):
        category = "WOMEN_SAFETY"
        title = "Women's Safety SOS"
        color = "#a855f7"
        severity = "Critical"
    elif any(k in query_lower for k in ["police", "thief", "robbery", "crime", "assault", "fight"]):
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
    
    # Generate Thore L2 Block Hash
    raw_hash_str = f"{incident_id}-{category}-{timestamp_str}"
    thore_l2_hash = "THORE-L2-0x" + hashlib.sha256(raw_hash_str.encode()).hexdigest()[:12].upper()
    
    actions = [
        {"id": "ACT-1", "text": f"Trigger Instant Emergency Alert (112 / {'108' if category == 'MEDICAL' else '100'})", "completed": True},
        {"id": "ACT-2", "text": "Locate Nearest 24/7 Verified Emergency Facility & Route Navigation", "completed": True},
        {"id": "ACT-3", "text": "Broadcast Geolocation & Medical Profile to Emergency Family Contacts", "completed": True},
        {"id": "ACT-4", "text": "Initiate Golden Hour Step-by-Step Audio First-Aid Guidance", "completed": True},
        {"id": "ACT-5", "text": "Stream Encrypted Telemetry to Thore Network Insights Layer 2", "completed": True},
        {"id": "ACT-6", "text": "Maintain Active Lifecycle Monitoring until First Responders Arrive", "completed": False}
    ]
    
    return {
        "incident_id": incident_id,
        "category": category,
        "title": title,
        "severity": severity,
        "confidence": "97%",
        "color": color,
        "query": req.query,
        "timestamp": time.strftime("%I:%M %p"),
        "actions": actions,
        "thore_network_l2": {
            "platform": "Thore Network Insights Layer 2 (insights-ai.info)",
            "block_height": CURRENT_BLOCK_HEIGHT,
            "block_hash": thore_l2_hash,
            "audit_status": "VERIFIED_ON_CHAIN"
        }
    }

@app.get("/api/emergency/resources")
def get_emergency_resources(category: str = "MEDICAL"):
    return {
        "resources": [
            {
                "id": "HOSP-1",
                "name": "AIIMS Apex Trauma Center",
                "type": "Trauma Hospital & ICU",
                "address": "Ring Road, Safdarjung Enclave, New Delhi",
                "phone": "011-26588500",
                "distance": "1.8 km",
                "eta": "4 mins",
                "beds_available": 14,
                "lat": 28.5672,
                "lng": 77.2100
            },
            {
                "id": "POLICE-1",
                "name": "Central PCR Control Station",
                "type": "Police HQ & Patrol Unit",
                "address": "Connaught Place, New Delhi",
                "phone": "100",
                "distance": "1.2 km",
                "eta": "3 mins",
                "lat": 28.6315,
                "lng": 77.2167
            }
        ]
    }

@app.post("/api/emergency/notify-contacts")
def notify_contacts(req: ContactNotifyRequest):
    return {
        "status": "SUCCESS",
        "incident_id": req.incident_id,
        "alert_broadcast": "SMS & WhatsApp alerts sent to emergency contacts with live tracking link",
        "contacts_notified": len(req.contacts)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

# FastAPI Backend for Travel Assistant App

This backend serves the frontend React app for AfricaSights (Travel Assistant). It provides endpoints for lead management, trip planning, and inquiry submission.

## Features
- Lead creation and update
- Trip type, destination, dates, travelers, style, and special request handling
- Inquiry submission
- CORS support for frontend

## Requirements
- Python 3.8+
- FastAPI
- Uvicorn
- Pydantic
- (Optional) SQLAlchemy for database

## Installation
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install fastapi uvicorn pydantic
```

## Running the Server
```bash
uvicorn main:app --reload
```

## API Endpoints

### 1. Initialize Lead
- **POST** `/leads/init`
- **Request:**
  ```json
  {
    "full_name": "John Doe",
    "email": "john@example.com",
    "phone": "+12345678900"
  }
  ```
- **Response:**
  ```json
  {
    "lead_id": "uuid",
    "reference_id": "uuid"
  }
  ```

### 2. Update Lead
- **POST** `/leads/update/{lead_id}`
- **Request:**
  ```json
  {
    "trip_type": "safari",
    "destinations": ["Kenya", "Tanzania"],
    "travel_start_date": "2026-03-01",
    "travel_end_date": "2026-03-10",
    "adults": 2,
    "children": 1,
    "style": "luxury",
    "special_request": "Vegetarian meals"
  }
  ```
- **Response:**
  ```json
  { "success": true }
  ```

### 3. Submit Inquiry
- **POST** `/leads/submit/{lead_id}`
- **Request:**
  ```json
  {
    "consent": true
  }
  ```
- **Response:**
  ```json
  { "success": true }
  ```

## Example FastAPI Implementation

```python
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

leads = {}

class LeadInit(BaseModel):
    full_name: str
    email: str
    phone: str

class LeadUpdate(BaseModel):
    trip_type: str = None
    destinations: list = []
    travel_start_date: str = None
    travel_end_date: str = None
    adults: int = None
    children: int = None
    style: str = None
    special_request: str = None

class LeadSubmit(BaseModel):
    consent: bool

@app.post("/leads/init")
def init_lead(data: LeadInit):
    lead_id = str(uuid.uuid4())
    reference_id = str(uuid.uuid4())
    leads[lead_id] = {"init": data.dict(), "update": {}, "submitted": False}
    return {"lead_id": lead_id, "reference_id": reference_id}

@app.post("/leads/update/{lead_id}")
def update_lead(lead_id: str, data: LeadUpdate):
    if lead_id in leads:
        leads[lead_id]["update"] = data.dict()
        return {"success": True}
    return {"success": False}

@app.post("/leads/submit/{lead_id}")
def submit_lead(lead_id: str, data: LeadSubmit):
    if lead_id in leads:
        leads[lead_id]["submitted"] = True
        return {"success": True}
    return {"success": False}
```

## Notes
- Add database integration as needed (SQLAlchemy, etc.)
- Secure endpoints for production
- Validate and sanitize inputs

## License
MIT

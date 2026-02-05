from fastapi import APIRouter, Depends, HTTPException
import logging
from datetime import datetime
from typing import List
from bson import ObjectId
import database, schemas, auth
from services import recognition

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

@router.get("/", response_model=List[schemas.Subscription])
async def get_subscriptions(
    current_user: schemas.UserInDB = Depends(auth.get_current_user)
):
    db = await database.get_db()
    cursor = db.subscriptions.find({"user_id": current_user.id})
    subs = await cursor.to_list(length=100)
    return [schemas.Subscription(**sub) for sub in subs]

@router.post("/", response_model=schemas.Subscription)
async def create_subscription(
    subscription: schemas.SubscriptionCreate,
    current_user: schemas.UserInDB = Depends(auth.get_current_user)
):
    db = await database.get_db()
    new_sub = subscription.model_dump()
    new_sub["user_id"] = current_user.id
    
    result = await db.subscriptions.insert_one(new_sub)
    new_sub["_id"] = result.inserted_id
    return schemas.Subscription(**new_sub)

@router.get("/recognize", response_model=schemas.RecognitionResponse)
async def preview_recognition(name: str):
    """Auxiliary route for frontend to preview logo while typing."""
    data = recognition.recognize_app(name)
    return schemas.RecognitionResponse(**data)

@router.post("/smart-add", response_model=schemas.Subscription)
async def smart_add_subscription(
    request: schemas.SmartAddRequest,
    current_user: schemas.UserInDB = Depends(auth.get_current_user)
):
    db = await database.get_db()
    
    # Auto-detect metadata
    metadata = recognition.recognize_app(request.name)
    logging.info(f"Smart-add metadata for '{request.name}': {metadata}")
    
    new_sub = request.model_dump()
    new_sub.update({
        "domain": metadata["domain"],
        "logo_url": metadata["logo_url"],
        "logo_primary": metadata["logo_primary"],
        "logo_fallback": metadata["logo_fallback"],
        "user_id": current_user.id,
        "start_date": request.start_date or datetime.now()
    })
    
    logging.info(f"Inserting subscription with primary logo: {new_sub.get('logo_primary')}")
    result = await db.subscriptions.insert_one(new_sub)
    new_sub["_id"] = result.inserted_id
    return schemas.Subscription(**new_sub)

@router.get("/{sub_id}", response_model=schemas.Subscription)
async def get_subscription(
    sub_id: str,
    current_user: schemas.UserInDB = Depends(auth.get_current_user)
):
    db = await database.get_db()
    if not ObjectId.is_valid(sub_id):
        raise HTTPException(status_code=400, detail="Invalid subscription ID")
        
    sub = await db.subscriptions.find_one({
        "_id": ObjectId(sub_id), 
        "user_id": current_user.id
    })
    
    if not sub:
        raise HTTPException(status_code=404, detail="Subscription not found")
    return schemas.Subscription(**sub)

@router.delete("/{sub_id}")
async def delete_subscription(
    sub_id: str,
    current_user: schemas.UserInDB = Depends(auth.get_current_user)
):
    db = await database.get_db()
    if not ObjectId.is_valid(sub_id):
        raise HTTPException(status_code=400, detail="Invalid subscription ID")

    result = await db.subscriptions.delete_one({
        "_id": ObjectId(sub_id), 
        "user_id": current_user.id
    })
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Subscription not found")
    
    return {"message": "Subscription deleted"}

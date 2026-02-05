from motor.motor_asyncio import AsyncIOMotorClient
import os

MONGODB_URL = "mongodb://localhost:27017" # Update if using Atlas or different port
DATABASE_NAME = "subtracker"

client = AsyncIOMotorClient(MONGODB_URL)
db = client[DATABASE_NAME]

async def get_db():
    return db

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth, subscriptions

app = FastAPI(title="Subscription Tracker API (MongoDB Edition)")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(auth.router)
app.include_router(subscriptions.router)

@app.get("/")
def root():
    return {"message": "Subscription Tracker API with MongoDB is running"}

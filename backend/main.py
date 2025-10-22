from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from groq_client import query_groq

app = FastAPI()

# CORS middleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class ChatRequest(BaseModel):
    role: str
    message: str

@app.get("/")
def root():
    return {"message": "Personal Chatbot Backend Running!"}

@app.post("/chat")
def chat(request: ChatRequest):  # ❌ normal def
    response = query_groq(request.role, request.message)  # no await
    return {"reply": response}

import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai

load_dotenv()

app = FastAPI(title="Mise API", version="0.1.0")

origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=4000)
    ingredients: list[str] = Field(default_factory=list)
    history: list[dict[str, str]] = Field(default_factory=list)

class ChatResponse(BaseModel):
    reply: str

@app.get("/")
def root():
    return {"name": "Mise API", "status": "running"}

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/api/chef/chat", response_model=ChatResponse)
def chef_chat(payload: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        from fastapi import HTTPException
        raise HTTPException(status_code=503, detail="Gemini API key is not configured on the backend.")

    client = genai.Client(api_key=api_key)
    model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

    ingredient_text = ", ".join(payload.ingredients) if payload.ingredients else "Not provided"
    conversation = "\n".join(
        f'{item.get("role", "user")}: {item.get("content", "")}'
        for item in payload.history[-8:]
    )

    prompt = f"""
You are Mise, a friendly, practical AI kitchen companion.
Help the user cook safely and confidently. Prefer clear, concise instructions.
When suggesting recipes, include ingredients, approximate time, difficulty,
steps, and useful substitutions. Never claim a food is safe if storage details
are uncertain; give cautious food-safety guidance.

Ingredients currently available: {ingredient_text}

Recent conversation:
{conversation}

User's latest message:
{payload.message}
"""

    response = client.models.generate_content(model=model, contents=prompt)
    return ChatResponse(reply=response.text or "I couldn't create a response just now. Please try again.")

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]

class ChatResponse(BaseModel):
    role: str
    content: str

@app.get("/")
def read_root():
    return {"message": "Carbon Credits AI Backend is running"}

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    # Placeholder for LLM integration
    # In a real scenario, you would call OpenAI/Gemini API here
    
    user_message = request.messages[-1].content
    
    # Simple mock response logic
    response_text = f"I received your question about '{user_message}'. As an AI assistant for Carbon Credits, I can help you understand offsets, verification standards, and market trends. (This is a mock response)"
    
    return ChatResponse(role="assistant", content=response_text)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

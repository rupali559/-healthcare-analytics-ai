from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

generator = pipeline("text-generation", model="gpt2")

class ChatRequest(BaseModel):
    question: str
    context: str

@app.get("/")
def root():
    return {"message": "ML Service running"}

@app.post("/chat")
def chat(req: ChatRequest):
    try:
        prompt = f"Context: {req.context}\nQuestion: {req.question}\nAnswer:"
        result = generator(prompt, max_new_tokens=50, num_return_sequences=1)
        answer = result[0]["generated_text"].split("Answer:")[-1].strip()
        return {"answer": answer}
    except Exception as e:
        return {"answer": "Sorry, I could not find an answer.", "error": str(e)}

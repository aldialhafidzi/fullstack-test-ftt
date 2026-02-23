from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sentiment import analyze_sentiment

app = FastAPI()

class SentimentRequest(BaseModel):
    text: str

class SentimentResponse(BaseModel):
    sentiment: str

@app.post("/analyze", response_model=SentimentResponse)
async def analyze(request: SentimentRequest):
    if not request.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    sentiment = analyze_sentiment(request.text)

    return SentimentResponse(sentiment=sentiment)
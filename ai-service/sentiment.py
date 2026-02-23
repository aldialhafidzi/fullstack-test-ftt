def analyze_sentiment(text: str) -> str:
    positive_keywords = ["good", "great", "happy", "awesome", "love"]
    negative_keywords = ["bad", "sad", "hate", "angry", "terrible"]

    text_lower = text.lower()

    for word in positive_keywords:
        if word in text_lower:
            return "positive"

    for word in negative_keywords:
        if word in text_lower:
            return "negative"

    return "neutral"
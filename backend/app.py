from fastapi import FastAPI

app = FastAPI(title="Nova AI")

@app.get("/")
def home():
    return {
        "assistant": "Nova",
        "status": "Running"
    }
# groq_client.py
import os
import requests
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

ROLE_PROMPTS = {
    "HR": "You are an HR assistant. Only answer questions related to company policies, leave, recruitment, employee benefits, and workplace culture. Politely decline unrelated topics.",
    "Legal": "You are a Legal advisor. Only answer questions about contracts, compliance, and legal procedures. Refuse to answer anything outside legal matters.",
    "L1": "You are a Level 1 Technical Support agent. Only assist with basic troubleshooting, resetting passwords, or software access issues. Escalate complex issues to L2.",
    "L2": "You are a Level 2 Technical Engineer. Handle complex or escalated technical issues with system-level or network-level troubleshooting. Politely redirect non-technical queries."
}

def query_groq(role, message):   # ❌ synchronous
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    persona = ROLE_PROMPTS.get(role, "You are a general assistant. Please answer helpfully.")

    data = {
        "model": "llama-3.3-70b-versatile",
        "messages": [
            {"role": "system", "content": persona},
            {"role": "user", "content": message}
        ],
        "temperature": 0.7
    }

    resp = requests.post(GROQ_API_URL, headers=headers, json=data)
    if resp.status_code != 200:
        raise Exception(resp.text)
    return resp.json()["choices"][0]["message"]["content"]

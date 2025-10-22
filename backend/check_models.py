import os
import requests
from dotenv import load_dotenv

load_dotenv()

url = "https://api.groq.com/openai/v1/models"
headers = {
    "Authorization": f"Bearer {os.getenv('GROQ_API_KEY')}",
    "Content-Type": "application/json"
}

resp = requests.get(url, headers=headers)

if resp.status_code == 200:
    print("✅ Available Groq Models:")
    for model in resp.json().get("data", []):
        print("-", model["id"])
else:
    print("❌ Error fetching models:", resp.text)

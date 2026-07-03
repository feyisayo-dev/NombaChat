import os
from dotenv import load_dotenv
from pyngrok import ngrok
import nest_asyncio
import uvicorn
import threading

# Load keys from .env file
load_dotenv()

# Ensure required keys exist
required_keys = ["GOOGLE_API_KEY", "NOMBA_CLIENT_ID", "NOMBA_CLIENT_SECRET", "NOMBA_ACCOUNT_ID"]
for key in required_keys:
    if not os.getenv(key):
        raise ValueError(f"❌ {key} not found in .env file. Please add it.")

# Authenticate ngrok (you still need to paste your token here or set NGROK_AUTHTOKEN in .env)
NGROK_TOKEN = os.getenv("NGROK_AUTHTOKEN")
if not NGROK_TOKEN:
    NGROK_TOKEN = input("Paste your ngrok authtoken: ")

ngrok.set_auth_token(NGROK_TOKEN)
ngrok.kill()

# Create public tunnel
public_url = ngrok.connect(8000).public_url
print("🌍 PUBLIC URL:      ", public_url)
print("🔗 Twilio webhook:  ", public_url + "/webhook/twilio")
print("\n✅ Paste this URL into your Twilio WhatsApp Sandbox webhook field.\n")

# Import the FastAPI app
from main import app

# Apply nest_asyncio (needed if running in Colab/Jupyter)
nest_asyncio.apply()

# Run the server
def run():
    uvicorn.run(app, host="0.0.0.0", port=8000)

# Start in background thread (so the script keeps running)
threading.Thread(target=run, daemon=True).start()

print("✅ Server is live and listening for messages.")
print("Press Ctrl+C to stop.")
input("Press Enter to exit... (server will continue in background)\n")
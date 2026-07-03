import os
from tkinter.messagebox import NO
import requests
from dotenv import load_dotenv

load_dotenv()

# Nomba Configuration (Update these in your .env)
NOMBA_API_URL = os.getenv("NOMBA_API_URL", "https://sandbox.api.nomba.com/v1/checkout/order")
NOMBA_ACCOUNT_ID = os.getenv("NOMBA_ACCOUNT_ID", "ACC-TEST-999")
NOMBA_ACCESS_TOKEN = os.getenv("NOMBA_ACCESS_TOKEN", "test-token")

def generate_nomba_checkout(amount_kobo: int, merchant_tx_ref: str) -> str:
    """
    Sends the Kobo total to Nomba Sandbox and returns the payment URL.
    Falls back to a mock URL if the sandbox is unreachable (for hackathon demos).
    """
    payload = {
        "amount": amount_kobo,
        "currency": "NGN",
        "reference": merchant_tx_ref,
        "accountId": NOMBA_ACCOUNT_ID
    }
    headers = {
        "Authorization": f"Bearer {NOMBA_ACCESS_TOKEN}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.post(NOMBA_API_URL, json=payload, headers=headers, timeout=10)
        response.raise_for_status()
        data = response.json()
        
        # Adjust this path based on actual Nomba response structure
        checkout_url = data.get("checkoutUrl") or data.get("data", {}).get("checkoutUrl")
        if checkout_url:
            return checkout_url
        else:
            raise Exception("No checkout URL in Nomba response")
            
    except Exception as e:
        print(f"⚠️ Nomba Sandbox call failed: {e}")
        print(f"🔄 Falling back to mock URL for hackathon testing.")
        # Mock URL for demonstration (replace with your actual ngrok url if needed)
        return f"https://sandbox.nomba.com/pay/{merchant_tx_ref}"
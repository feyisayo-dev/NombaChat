import os
from typing import List, Optional
from pydantic import BaseModel, Field
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()  # Loads GOOGLE_API_KEY from .env file

# =====================================================================
# Pydantic Schemas (Strict JSON Structure)
# =====================================================================
class OrderItem(BaseModel):
    product_name: str = Field(description="The generic item name extracted from message text")
    quantity: int = Field(description="The number of units requested", ge=1)
    size: Optional[str] = Field(default=None, description="Size explicitly requested (e.g., '43', 'XL'). Null if not mentioned.")
    colour: Optional[str] = Field(default=None, description="Colour explicitly requested. Null if not mentioned.")

class OrderSummary(BaseModel):
    items: List[OrderItem] = Field(description="Array of all parsed customer items")

# =====================================================================
# Gemini Configuration
# =====================================================================
API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise ValueError("❌ GOOGLE_API_KEY not found in environment variables. Please add it to your .env file.")

client = genai.Client(api_key=API_KEY)

SYSTEM_PROMPT = """
You are an intelligent Nigerian sales bot for conversational commerce. Your job is to extract structured order intents from incoming WhatsApp messages.
You understand local abbreviations, Nigerian variations, typos, and Pidgin English:
- 'gimme', 'send', 'abeg buy me' -> intent to purchase
- 'snickers' -> sneakers
- 'mineral' -> coke
- 'large' / 'size 44' -> size dimension

Extract only what is requested. If color or size is absent, leave it null.
"""

def parse_with_gemini(text: str) -> OrderSummary:
    """Sends raw text to Gemini and returns a validated OrderSummary object."""
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=f"Extract order tokens from: {text}",
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            response_schema=OrderSummary,  # Forces the exact shape
            temperature=0.1
        )
    )
    return response.parsed
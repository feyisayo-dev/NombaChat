from fastapi import FastAPI, Request, Form, Response
import uuid
from database import init_and_seed_db, process_and_calculate_total
from ai_engine import parse_with_gemini
from nomba_client import generate_nomba_checkout

# Seed DB when the server starts
init_and_seed_db()

app = FastAPI()

@app.get("/")
async def home():
    return {"status": "Nomba Social is running"}

@app.post("/webhook/twilio")
async def twilio_webhook(From: str = Form(...), Body: str = Form(...)):
    print(f"📩 Message from {From}: {Body}")
    if not Body.strip():
        return Response(content="<Response><Message>Send a valid order.</Message></Response>", media_type="application/xml")
    try:
        parsed = parse_with_gemini(Body)
        amount_kobo = process_and_calculate_total(parsed)
        tx_ref = f"TX-{uuid.uuid4().hex[:8].upper()}"
        payment_link = generate_nomba_checkout(amount_kobo, tx_ref)
        naira = amount_kobo / 100
        reply = f"<Response><Message>✅ Total: ₦{naira:,.2f}. Pay here: {payment_link}</Message></Response>"
        return Response(content=reply.strip(), media_type="application/xml")
    except Exception as e:
        print(f"❌ Error: {e}")
        return Response(content="<Response><Message>Error processing order.</Message></Response>", media_type="application/xml")
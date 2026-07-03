Nomba Social (WhatsApp Commerce OS)
An automated conversational commerce engine bringing Nomba's payment infrastructure directly into WhatsApp.

In Nigeria, social commerce is fundamentally conversational. Millions of informal merchants sell through WhatsApp DMs, spending hours manually parsing orders, calculating totals, and sharing account details. Nomba Social eliminates this friction. It acts as an AI-powered back-office that reads customer DMs, matches unstructured text to a merchant's inventory, calculates exact totals, and instantly replies with a secure Nomba checkout link.

System Architecture & Tech Stack
This project was built with a focus on low latency, strict data validation, and enterprise-grade API compliance.

Core Backend: Python & FastAPI (Asynchronous event handling)

NLP & Intent Extraction: Gemini 2.5 Flash + Pydantic (Strict JSON Structured Outputs)

Database & State Management: SQLite (Relational ledger with fuzzy-matching)

FinTech Infrastructure: Nomba Checkout API (Dynamic payment link generation)

Communication Gateway: Twilio WhatsApp API & TwiML (Automated XML messaging)

Tunneling: Ngrok (Local-to-public webhook exposure)

Core Features
Conversational AI Parser: Uses Gemini 2.5 Flash to understand Nigerian Pidgin, slang (e.g., "gimme", "kicks", "coke"), and unstructured text, extracting precise intents (item, quantity, size, color) into a strict JSON schema.

Fuzzy Catalog Matching: A custom SQLite resolution engine that maps conversational slang to official merchant inventory using indexed search_keywords.

The Kobo Transformer: Automates financial compliance by isolating user-facing Naira values from the backend and enforcing strict Kobo integer calculations for the Nomba API.

Idempotency Shield: Database-level tracking of merchant_tx_ref and Nomba Webhook request IDs to strictly prevent double-processing of payments.

Zero-Click Merchant Operations: Fully automated order ingestion and invoice generation without the merchant needing to open a dashboard or manually type a response.

Local Setup & Installation
Follow these instructions to run the conversational engine on your local machine.

1. Prerequisites
You will need the following accounts and keys:

Google AI Studio (For the Gemini API Key)

Nomba Developer Dashboard (Sandbox Account ID, Client ID, Client Secret)

Twilio Console (WhatsApp Sandbox access)

Ngrok (Auth token for tunneling)

2. Clone and Install
Bash
git clone https://github.com/yourusername/nomba-social.git
cd nomba-social

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
3. Environment Variables
Create a file named .env in the root directory and add your credentials:

Code snippet
# AI Engine
GOOGLE_API_KEY=your_gemini_api_key_here

# Nomba Sandbox Credentials
NOMBA_ACCOUNT_ID=your_account_id_here
NOMBA_CLIENT_ID=your_client_id_here
NOMBA_CLIENT_SECRET=your_client_secret_here
NOMBA_ACCESS_TOKEN=your_sandbox_token_here
NOMBA_API_URL=https://sandbox.api.nomba.com/v1/checkout/order

# Tunneling
NGROK_AUTHTOKEN=your_ngrok_token_here
4. Boot the Engine
Run the startup script. This will initialize the SQLite database, seed the mock inventory, start the FastAPI server, and establish the Ngrok tunnel simultaneously.

Bash
python run.py
5. Connect the Twilio Webhook
Once the server is running, the terminal will output a public Ngrok URL (e.g., https://xxxx-xxxx.ngrok-free.app/webhook/twilio).

Go to your Twilio WhatsApp Sandbox Settings.

Paste this exact URL into the "When a message comes in" webhook field.

Save the configuration.

🧪 Testing the Pipeline
Send a WhatsApp message to your Twilio Sandbox number using varying levels of conversational complexity:

Simple: "gimme 1 coke"

Medium: "I need 2 black polo shirts and 1 white sneakers"

Complex (Slang): "Abeg send three white sneakers size 44, one blue jean size 32, and 2 large chicken pies sharp sharp"

The system will instantly parse the intent, match the items to the local database, calculate the Kobo value, ping the Nomba Sandbox API, and reply to your WhatsApp with an itemized receipt and a clickable Nomba checkout link.

📂 Repository Structure
Plaintext
nomba-social/
├── main.py              # FastAPI application and Twilio webhook routes
├── ai_engine.py         # Gemini 2.5 Flash configuration and Pydantic schemas
├── database.py          # SQLite initialization, seeding, and fuzzy matching
├── nomba_client.py      # Nomba Checkout API integration layer
├── run.py               # Main execution script (Uvicorn + Ngrok threading)
├── requirements.txt     # Project dependencies
├── .env                 # Environment variables (ignored in version control)
└── .gitignore           # Security and caching exclusions
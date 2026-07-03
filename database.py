import sqlite3

DB_NAME = "nomba_social.db"

def init_and_seed_db():
    """Creates all 6 tables and seeds the product catalog with mock data."""
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Enable foreign keys
    cursor.execute("PRAGMA foreign_keys = ON;")
    
    # Table 1: Merchants
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS merchants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        whatsapp_business_number TEXT UNIQUE NOT NULL,
        nomba_account_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)
    
    # Table 2: Customers
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        whatsapp_number TEXT UNIQUE NOT NULL,
        customer_name TEXT,
        virtual_account_number TEXT,
        virtual_account_bank TEXT,
        trust_score INTEGER DEFAULT 100
    );
    """)
    
    # Table 3: Products (The Catalog)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        search_keywords TEXT NOT NULL,
        price_naira INTEGER NOT NULL,
        price_kobo INTEGER NOT NULL
    );
    """)
    
    # Table 4: Orders
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        merchant_id INTEGER,
        customer_id INTEGER,
        raw_dm_text TEXT NOT NULL,
        total_amount_kobo INTEGER NOT NULL,
        merchant_tx_ref TEXT UNIQUE NOT NULL,
        nomba_order_id TEXT,
        checkout_url TEXT,
        status TEXT CHECK(status IN ('pending_payment', 'paid', 'short_paid', 'cancelled')) DEFAULT 'pending_payment',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(merchant_id) REFERENCES merchants(id),
        FOREIGN KEY(customer_id) REFERENCES customers(id)
    );
    """)
    
    # Table 5: Order Items
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER,
        product_id INTEGER,
        quantity INTEGER NOT NULL,
        extracted_size TEXT,
        price_at_purchase_kobo INTEGER NOT NULL,
        FOREIGN KEY(order_id) REFERENCES orders(id),
        FOREIGN KEY(product_id) REFERENCES products(id)
    );
    """)
    
    # Table 6: Nomba Webhook Logs (Idempotency Shield)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS nomba_webhook_logs (
        request_id TEXT PRIMARY KEY,
        merchant_tx_ref TEXT NOT NULL,
        raw_payload TEXT NOT NULL,
        processed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)
    
    # Clear old products and seed fresh data
    cursor.execute("DELETE FROM products;")
    
    products_catalog = [
        ("White Sneakers", "white sneakers, kicks, canvas, shoe, shoes, snickers", 25000),
        ("Black Polo Shirt", "black polo, polo shirt, dark top, collar shirt", 8000),
        ("Blue Jeans", "blue jeans, denim, jean, corporate trousers", 12000),
        ("Chicken Pie", "chicken pies, meat pie, snacks, pie", 1500),
        ("Coca-Cola", "coke, coca cola, soft drink, mineral, beverage", 500),
        ("Red Face Cap", "red cap, facecap, hat", 4500)
    ]
    
    for name, keywords, price_naira in products_catalog:
        price_kobo = price_naira * 100
        cursor.execute("""
        INSERT INTO products (name, search_keywords, price_naira, price_kobo)
        VALUES (?, ?, ?, ?);
        """, (name, keywords.lower(), price_naira, price_kobo))
        
    # Seed a default test merchant
    cursor.execute("INSERT OR IGNORE INTO merchants (id, whatsapp_business_number, nomba_account_id) VALUES (1, 'whatsapp:+2348011112222', 'ACC-TEST-999');")
    
    conn.commit()
    conn.close()
    print("🎯 Database schema created and product catalog seeded successfully!")

def process_and_calculate_total(parsed_data):
    """
    Takes the AI's OrderSummary, matches each item to the database,
    and returns the strict Kobo total for Nomba.
    """
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    running_total_kobo = 0
    print(f"\n🔍 Database Resolution Ledger:")
    
    for item in parsed_data.items:
        clean_name = item.product_name.lower().strip()
        search_pattern = f"%{clean_name}%"
        
        # Localized fuzzy matching on Name and Keywords
        cursor.execute("""
            SELECT id, name, price_kobo, price_naira 
            FROM products 
            WHERE lower(name) LIKE ? OR search_keywords LIKE ? 
            LIMIT 1;
        """, (search_pattern, search_pattern))
        
        row = cursor.fetchone()
        
        if row:
            p_id, official_name, price_kobo, price_naira = row
            item_total = price_kobo * item.quantity
            running_total_kobo += item_total
            print(f"  ✅ [MATCH] '{item.product_name}' -> Linked to database product: '{official_name}'")
            print(f"     Specs: Qty: {item.quantity} | Unit: ₦{price_naira} | Line Total: ₦{item_total / 100:,.2f}")
        else:
            # Resilient fallback for uncataloged items
            fallback_naira = 5000
            fallback_kobo = fallback_naira * 100
            item_total = fallback_kobo * item.quantity
            running_total_kobo += item_total
            print(f"  ⚠️ [MISS] '{item.product_name}' not found. Applied fallback: ₦{fallback_naira}")
            
    conn.close()
    return running_total_kobo

from database import init_db
from app import app, load_pending_orders

init_db()
load_pending_orders()

client = app.test_client()

print("TESTING FOODIEEXPRESS ORDER SYSTEM")
print("----------------------------------")

# Place a sample customer order
response = client.post(
    "/api/orders",
    json={
        "items": [
            {"food_id": 1, "quantity": 2},
            {"food_id": 2, "quantity": 1}
        ]
    }
)

print("\nPLACE ORDER:")
print(response.get_json())

# Display pending orders
response = client.get("/api/orders/queue")

print("\nORDER QUEUE:")
print(response.get_json())

# Process the next order
response = client.post("/api/orders/process-next")

print("\nPROCESS NEXT ORDER:")
print(response.get_json())

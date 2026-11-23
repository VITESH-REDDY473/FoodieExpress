
import sqlite3

DATABASE_NAME = "foodieexpress.db"

restaurants_data = [
    ("South Spice Restaurant", "South Indian", 4.8),
    ("Hyderabad Biryani House", "Biryani and Mughlai", 4.9),
    ("Punjabi Dhaba", "North Indian", 4.7),
    ("Street Food Corner", "Street Food", 4.6),
    ("Food Fusion Kitchen", "Fast Food", 4.5)
]

food_data = {
    "South Spice Restaurant": [
        ("Masala Dosa", 80), ("Idli Sambar", 50),
        ("Medu Vada", 50), ("Onion Uttapam", 90), ("Pongal", 70)
    ],
    "Hyderabad Biryani House": [
        ("Chicken Dum Biryani", 180), ("Mutton Biryani", 250),
        ("Chicken 65", 150), ("Veg Biryani", 140), ("Egg Biryani", 130)
    ],
    "Punjabi Dhaba": [
        ("Paneer Butter Masala", 180), ("Butter Naan", 45),
        ("Chole Bhature", 100), ("Dal Makhani", 150), ("Veg Thali", 160)
    ],
    "Street Food Corner": [
        ("Pav Bhaji", 100), ("Pani Puri", 50),
        ("Samosa", 30), ("Vada Pav", 40), ("Dahi Puri", 60)
    ],
    "Food Fusion Kitchen": [
        ("Chicken Burger", 149), ("Veg Pizza", 179),
        ("French Fries", 90), ("Veg Sandwich", 100), ("Chocolate Cake", 129)
    ]
}


def get_connection():
    connection = sqlite3.connect(DATABASE_NAME)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS restaurants (
            restaurant_id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            category TEXT NOT NULL,
            rating REAL
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS food_items (
            food_id INTEGER PRIMARY KEY AUTOINCREMENT,
            restaurant_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            FOREIGN KEY (restaurant_id)
                REFERENCES restaurants(restaurant_id),
            UNIQUE (restaurant_id, name)
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS orders (
            order_id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_number TEXT NOT NULL UNIQUE,
            order_date TEXT NOT NULL,
            total_amount REAL NOT NULL,
            status TEXT NOT NULL
        )
    """)

    # Add new columns without deleting existing orders
    cursor.execute("PRAGMA table_info(orders)")
    existing_columns = [column["name"] for column in cursor.fetchall()]

    new_columns = {
        "payment_method": "TEXT DEFAULT 'Cash on Delivery'",
        "payment_status": "TEXT DEFAULT 'Pending'",
        "delivery_status": "TEXT DEFAULT 'Confirming Your Order'"
    }

    for column_name, column_type in new_columns.items():
        if column_name not in existing_columns:
            cursor.execute(
                f"ALTER TABLE orders ADD COLUMN {column_name} {column_type}"
            )

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS order_items (
            order_item_id INTEGER PRIMARY KEY AUTOINCREMENT,
            order_id INTEGER NOT NULL,
            food_id INTEGER NOT NULL,
            quantity INTEGER NOT NULL,
            item_price REAL NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(order_id),
            FOREIGN KEY (food_id) REFERENCES food_items(food_id)
        )
    """)

    for name, category, rating in restaurants_data:
        cursor.execute("""
            INSERT OR IGNORE INTO restaurants (name, category, rating)
            VALUES (?, ?, ?)
        """, (name, category, rating))

    for restaurant_name, items in food_data.items():
        cursor.execute(
            "SELECT restaurant_id FROM restaurants WHERE name = ?",
            (restaurant_name,)
        )
        restaurant = cursor.fetchone()
        restaurant_id = restaurant["restaurant_id"]

        for food_name, price in items:
            cursor.execute("""
                INSERT OR IGNORE INTO food_items
                (restaurant_id, name, price)
                VALUES (?, ?, ?)
            """, (restaurant_id, food_name, price))

    connection.commit()
    connection.close()

    print("FoodieExpress database updated successfully!")


if __name__ == "__main__":
    init_db()

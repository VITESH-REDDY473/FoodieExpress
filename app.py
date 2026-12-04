from flask import Flask, render_template, request, jsonify
from database import init_db, get_connection
from algorithms.order_management import OrderQueue, OrderItemLinkedList
from datetime import datetime
import json
import re

app = Flask(__name__)

order_queue = OrderQueue()

DELIVERY_STAGES = [
    "Confirming Your Order",
    "Preparing Your Food",
    "Out for Delivery",
    "Delivered"
]

PAYMENT_METHODS = [
    "Cash on Delivery",
    "Google Pay",
    "PhonePe",
    "Paytm",
    "Credit Card",
    "Debit Card"
]

ADDRESS_FIELDS = [
    "name", "mobile", "house", "street",
    "area", "city", "state", "pincode"
]


def parse_delivery_address(value):
    if not value:
        return None

    try:
        return json.loads(value)
    except (TypeError, json.JSONDecodeError):
        return None


def load_pending_orders():
    global order_queue
    order_queue = OrderQueue()

    conn = get_connection()
    orders = conn.execute(
        "SELECT order_id FROM orders WHERE status = ? ORDER BY order_id",
        ("Pending",)
    ).fetchall()
    conn.close()

    for order in orders:
        order_queue.enqueue(order["order_id"])


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/orders", methods=["POST"])
def place_order():
    data = request.get_json(silent=True) or {}

    items_data = data.get("items", [])
    payment_method = data.get("payment_method", "Cash on Delivery")
    payment_success = data.get("payment_success", True)
    delivery_address = data.get("delivery_address")

    if not isinstance(items_data, list) or not items_data:
        return jsonify({"error": "Your cart is empty"}), 400

    if payment_method not in PAYMENT_METHODS:
        return jsonify({"error": "Invalid payment method"}), 400

    if not isinstance(delivery_address, dict):
        return jsonify({"error": "Please provide a delivery address"}), 400

    for field in ADDRESS_FIELDS:
        if not str(delivery_address.get(field, "")).strip():
            return jsonify({
                "error": "Please provide all required delivery address fields"
            }), 400

    if not re.fullmatch(r"[0-9]{10}", str(delivery_address["mobile"])):
        return jsonify({"error": "Enter a valid 10-digit mobile number"}), 400

    if not re.fullmatch(r"[0-9]{6}", str(delivery_address["pincode"])):
        return jsonify({"error": "Enter a valid 6-digit PIN code"}), 400

    if payment_method == "Cash on Delivery":
        payment_status = "Pending"
    else:
        payment_status = "Paid" if payment_success else "Failed"

        if not payment_success:
            return jsonify({
                "message": "Demo payment failed. Please try again.",
                "payment_status": "Failed"
            }), 402

    items_list = OrderItemLinkedList()
    conn = get_connection()

    try:
        for item in items_data:
            food_name = item["food_name"]
            restaurant_name = item["restaurant_name"]
            quantity = int(item["quantity"])

            if quantity <= 0:
                raise ValueError("Quantity must be greater than zero")

            food = conn.execute(
                """
                SELECT food_items.food_id, food_items.name, food_items.price
                FROM food_items
                JOIN restaurants
                ON food_items.restaurant_id = restaurants.restaurant_id
                WHERE food_items.name = ? AND restaurants.name = ?
                """,
                (food_name, restaurant_name)
            ).fetchone()

            if food is None:
                raise ValueError("Food item not found")

            items_list.add_item(
                food["food_id"],
                food["name"],
                food["price"],
                quantity
            )

        order_items = items_list.get_items()
        total = items_list.calculate_total()

        order_number = "FE" + datetime.now().strftime("%Y%m%d%H%M%S%f")
        order_date = datetime.now().strftime("%d-%m-%Y %I:%M %p")
        address_json = json.dumps(delivery_address)

        cursor = conn.execute(
            """
            INSERT INTO orders
            (
                order_number, order_date, total_amount, status,
                payment_method, payment_status, delivery_status,
                delivery_address
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                order_number,
                order_date,
                total,
                "Pending",
                payment_method,
                payment_status,
                "Confirming Your Order",
                address_json
            )
        )

        order_id = cursor.lastrowid

        for item in order_items:
            conn.execute(
                """
                INSERT INTO order_items
                (order_id, food_id, quantity, item_price)
                VALUES (?, ?, ?, ?)
                """,
                (
                    order_id,
                    item["food_id"],
                    item["quantity"],
                    item["price"]
                )
            )

        conn.commit()
        order_queue.enqueue(order_id)

        return jsonify({
            "message": "Order placed successfully",
            "order_id": order_id,
            "order_number": order_number,
            "total_amount": total,
            "status": "Pending",
            "payment_method": payment_method,
            "payment_status": payment_status,
            "delivery_status": "Confirming Your Order",
            "delivery_address": delivery_address,
            "queue": order_queue.display()
        }), 201

    except (ValueError, KeyError, TypeError) as error:
        conn.rollback()
        return jsonify({"error": str(error)}), 400

    except Exception:
        conn.rollback()
        app.logger.exception("Could not place order")
        return jsonify({"error": "Unable to place order"}), 500

    finally:
        conn.close()


@app.route("/api/orders/queue", methods=["GET"])
def view_order_queue():
    return jsonify({
        "pending_orders": order_queue.display(),
        "next_order": order_queue.peek()
    })


@app.route("/api/orders/process-next", methods=["POST"])
def process_next_order():
    if order_queue.is_empty():
        return jsonify({"message": "No pending orders"}), 404

    order_id = order_queue.peek()
    conn = get_connection()

    try:
        cursor = conn.execute(
            """
            UPDATE orders
            SET status = ?, delivery_status = ?
            WHERE order_id = ? AND status = ?
            """,
            ("Processing", "Preparing Your Food", order_id, "Pending")
        )

        if cursor.rowcount == 0:
            conn.rollback()
            load_pending_orders()
            return jsonify({
                "error": "Queue refreshed. Please try again."
            }), 409

        conn.commit()
        order_queue.dequeue()

        return jsonify({
            "message": "Order is now processing",
            "processed_order": order_id,
            "delivery_status": "Preparing Your Food",
            "remaining_orders": order_queue.display()
        })

    finally:
        conn.close()


@app.route("/api/orders/<int:order_id>/delivery-status", methods=["POST"])
def update_delivery_status(order_id):
    data = request.get_json(silent=True) or {}
    new_status = data.get("delivery_status")

    if new_status not in DELIVERY_STAGES:
        return jsonify({"error": "Invalid delivery status"}), 400

    conn = get_connection()

    try:
        order = conn.execute(
            "SELECT delivery_status FROM orders WHERE order_id = ?",
            (order_id,)
        ).fetchone()

        if order is None:
            return jsonify({"error": "Order not found"}), 404

        current_status = order["delivery_status"]
        current_index = DELIVERY_STAGES.index(current_status)
        new_index = DELIVERY_STAGES.index(new_status)

        if new_index != current_index + 1:
            return jsonify({
                "error": "Please update to the next delivery stage only"
            }), 400

        order_status = "Delivered" if new_status == "Delivered" else "Processing"

        conn.execute(
            """
            UPDATE orders
            SET delivery_status = ?, status = ?
            WHERE order_id = ?
            """,
            (new_status, order_status, order_id)
        )

        conn.commit()

        return jsonify({
            "message": "Delivery status updated",
            "order_id": order_id,
            "delivery_status": new_status
        })

    finally:
        conn.close()


@app.route("/api/orders/<int:order_id>/tracking", methods=["GET"])
def track_order(order_id):
    conn = get_connection()

    try:
        order = conn.execute(
            "SELECT * FROM orders WHERE order_id = ?",
            (order_id,)
        ).fetchone()

        if order is None:
            return jsonify({"error": "Order not found"}), 404

        current_index = DELIVERY_STAGES.index(order["delivery_status"])

        return jsonify({
            "order_id": order["order_id"],
            "order_number": order["order_number"],
            "total_amount": order["total_amount"],
            "status": order["status"],
            "payment_method": order["payment_method"],
            "payment_status": order["payment_status"],
            "delivery_status": order["delivery_status"],
            "delivery_address": parse_delivery_address(
                order["delivery_address"]
            ),
            "stages": [
                {
                    "name": stage,
                    "completed": index <= current_index
                }
                for index, stage in enumerate(DELIVERY_STAGES)
            ]
        })

    finally:
        conn.close()


@app.route("/api/orders", methods=["GET"])
def get_all_orders():
    conn = get_connection()

    try:
        orders = conn.execute(
            "SELECT * FROM orders ORDER BY order_id DESC"
        ).fetchall()

        result = []

        for order in orders:
            items = conn.execute(
                """
                SELECT food_items.name,
                       restaurants.name AS restaurant_name,
                       order_items.quantity,
                       order_items.item_price
                FROM order_items
                JOIN food_items
                ON order_items.food_id = food_items.food_id
                JOIN restaurants
                ON food_items.restaurant_id = restaurants.restaurant_id
                WHERE order_items.order_id = ?
                """,
                (order["order_id"],)
            ).fetchall()

            result.append({
                "order_id": order["order_id"],
                "order_number": order["order_number"],
                "order_date": order["order_date"],
                "total_amount": order["total_amount"],
                "status": order["status"],
                "payment_method": order["payment_method"],
                "payment_status": order["payment_status"],
                "delivery_status": order["delivery_status"],
                "delivery_address": parse_delivery_address(
                    order["delivery_address"]
                ),
                "items": [
                    {
                        "name": item["name"],
                        "restaurant": item["restaurant_name"],
                        "quantity": item["quantity"],
                        "price": item["item_price"]
                    }
                    for item in items
                ]
            })

        return jsonify(result)

    finally:
        conn.close()


if __name__ == "__main__":
    init_db()
    load_pending_orders()
    app.run(debug=True)
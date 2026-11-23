
class QueueNode:
    def __init__(self, order_id):
        self.order_id = order_id
        self.next = None


class OrderQueue:
    def __init__(self):
        self.front = None
        self.rear = None
        self.size = 0

    def enqueue(self, order_id):
        new_node = QueueNode(order_id)

        if self.rear is None:
            self.front = new_node
            self.rear = new_node
        else:
            self.rear.next = new_node
            self.rear = new_node

        self.size += 1

    def dequeue(self):
        if self.front is None:
            return None

        order_id = self.front.order_id
        self.front = self.front.next

        if self.front is None:
            self.rear = None

        self.size -= 1
        return order_id

    def peek(self):
        if self.front is None:
            return None
        return self.front.order_id

    def is_empty(self):
        return self.front is None

    def display(self):
        orders = []
        current = self.front

        while current is not None:
            orders.append(current.order_id)
            current = current.next

        return orders


class ItemNode:
    def __init__(self, food_id, name, price, quantity):
        self.food_id = food_id
        self.name = name
        self.price = price
        self.quantity = quantity
        self.next = None


class OrderItemLinkedList:
    def __init__(self):
        self.head = None

    def add_item(self, food_id, name, price, quantity):
        existing = self.find_item(food_id)

        if existing:
            existing.quantity += quantity
            return

        new_node = ItemNode(food_id, name, price, quantity)

        if self.head is None:
            self.head = new_node
        else:
            current = self.head

            while current.next is not None:
                current = current.next

            current.next = new_node

    def find_item(self, food_id):
        current = self.head

        while current is not None:
            if current.food_id == food_id:
                return current
            current = current.next

        return None

    def remove_item(self, food_id):
        current = self.head
        previous = None

        while current is not None:
            if current.food_id == food_id:
                if previous is None:
                    self.head = current.next
                else:
                    previous.next = current.next

                return True

            previous = current
            current = current.next

        return False

    def get_items(self):
        items = []
        current = self.head

        while current is not None:
            items.append({
                "food_id": current.food_id,
                "name": current.name,
                "price": current.price,
                "quantity": current.quantity,
                "subtotal": current.price * current.quantity
            })

            current = current.next

        return items

    def calculate_total(self):
        total = 0
        current = self.head

        while current is not None:
            total += current.price * current.quantity
            current = current.next

        return total

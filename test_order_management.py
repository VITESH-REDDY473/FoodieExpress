
from algorithms.order_management import OrderQueue, OrderItemLinkedList

print("CUSTOMER ORDER MANAGEMENT")
print("--------------------------")

orders = OrderQueue()

orders.enqueue(101)
orders.enqueue(102)
orders.enqueue(103)

print("Pending Orders:", orders.display())
print("Next Order:", orders.peek())
print("Processing Order:", orders.dequeue())
print("Remaining Orders:", orders.display())

print("\nORDER ITEMS LINKED LIST")
print("----------------------")

items = OrderItemLinkedList()

items.add_item(1, "Masala Dosa", 80, 2)
items.add_item(2, "Idli Sambar", 50, 1)
items.add_item(3, "Medu Vada", 50, 2)

print("Order Items:", items.get_items())
print("Total Amount: Rs.", items.calculate_total())

items.remove_item(2)

print("After Removing Idli Sambar:")
print("Updated Items:", items.get_items())
print("Updated Total: Rs.", items.calculate_total())

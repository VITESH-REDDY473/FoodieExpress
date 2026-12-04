const restaurants = [
    {
        id: 1, name: "South Spice Restaurant",
        category: "South Indian • Breakfast & Meals", rating: "4.8",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
        items: [
            { id: 101, name: "Masala Dosa", price: 80, image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600" },
            { id: 102, name: "Idli Sambar", price: 50, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600" },
            { id: 103, name: "Medu Vada", price: 50, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" },
            { id: 104, name: "Onion Uttapam", price: 90, image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600" },
            { id: 105, name: "Pongal", price: 70, image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600" }
        ]
    },
    {
        id: 2, name: "Hyderabad Biryani House",
        category: "Biryani • Mughlai", rating: "4.9",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
        items: [
            { id: 201, name: "Chicken Dum Biryani", price: 180, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600" },
            { id: 202, name: "Mutton Biryani", price: 250, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600" },
            { id: 203, name: "Chicken 65", price: 150, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600" },
            { id: 204, name: "Veg Biryani", price: 140, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600" },
            { id: 205, name: "Egg Biryani", price: 130, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600" }
        ]
    },
    {
        id: 3, name: "Punjabi Dhaba",
        category: "North Indian • Punjabi", rating: "4.7",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700",
        items: [
            { id: 301, name: "Paneer Butter Masala", price: 180, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600" },
            { id: 302, name: "Butter Naan", price: 45, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" },
            { id: 303, name: "Chole Bhature", price: 100, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600" },
            { id: 304, name: "Dal Makhani", price: 150, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600" },
            { id: 305, name: "Veg Thali", price: 160, image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600" }
        ]
    },
    {
        id: 4, name: "Street Food Corner",
        category: "Street Food • Snacks", rating: "4.6",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
        items: [
            { id: 401, name: "Pav Bhaji", price: 100, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600" },
            { id: 402, name: "Pani Puri", price: 50, image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600" },
            { id: 403, name: "Samosa", price: 30, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600" },
            { id: 404, name: "Vada Pav", price: 40, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600" },
            { id: 405, name: "Dahi Puri", price: 60, image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=600" }
        ]
    },
    {
        id: 5, name: "Food Fusion Kitchen",
        category: "Fast Food • International", rating: "4.5",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
        items: [
            { id: 501, name: "Chicken Burger", price: 149, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
            { id: 502, name: "Veg Pizza", price: 179, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
            { id: 503, name: "French Fries", price: 90, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600" },
            { id: 504, name: "Veg Sandwich", price: 100, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600" },
            { id: 505, name: "Chocolate Cake", price: 129, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" }
        ]
    }
];

let cart = [];
let currentRestaurant = null;
let orders = [];
let currentOrderId = null;

let deliveryAddress = JSON.parse(
    localStorage.getItem("foodieDeliveryAddress") || "null"
);


// PAGE NAVIGATION

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const pages = {
        home: "homePage",
        restaurants: "restaurantsPage",
        menu: "menuPage",
        orders: "ordersPage",
        address: "addressPage",
        payment: "paymentPage",
        tracking: "trackingPage"
    };

    const selectedPage = document.getElementById(pages[page]);

    if (!selectedPage) return;

    selectedPage.classList.remove("hidden");

    if (page === "home") renderFeatured();
    if (page === "restaurants") renderRestaurants();
    if (page === "orders") renderOrders();
    if (page === "address") renderSavedAddress();

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// RESTAURANTS

function renderFeatured() {
    document.getElementById("featuredRestaurants").innerHTML =
        restaurants.slice(0, 3).map(restaurantCard).join("");
}

function renderRestaurants() {
    document.getElementById("restaurantList").innerHTML =
        restaurants.map(restaurantCard).join("");
}

function restaurantCard(restaurant) {
    return `
        <article class="restaurant-card">
            <img src="${restaurant.image}" alt="${restaurant.name}"
                 onerror="this.src='https://placehold.co/600x350?text=Restaurant'">
            <div class="restaurant-info">
                <h3>${restaurant.name}</h3>
                <p>${restaurant.category}</p>
                <div class="card-bottom">
                    <span class="rating">★ ${restaurant.rating}</span>
                    <button class="small-button" onclick="openRestaurant(${restaurant.id})">
                        View Menu →
                    </button>
                </div>
            </div>
        </article>`;
}

function openRestaurant(id) {
    currentRestaurant = restaurants.find(restaurant => restaurant.id === id);
    if (!currentRestaurant) return;

    document.getElementById("restaurantBanner").innerHTML = `
        <p class="eyebrow">WELCOME TO</p>
        <h1>${currentRestaurant.name}</h1>
        <p>${currentRestaurant.category} &nbsp; • &nbsp; ★ ${currentRestaurant.rating}</p>
    `;

    document.getElementById("menuTitle").textContent =
        `${currentRestaurant.name} Menu`;

    document.getElementById("menuItems").innerHTML =
        currentRestaurant.items.map(item => `
            <article class="food-card">
                <img src="${item.image}" alt="${item.name}"
                     onerror="this.src='https://placehold.co/600x350?text=Food'">
                <div class="food-info">
                    <h3>${item.name}</h3>
                    <p>Freshly prepared and delicious</p>
                    <div class="card-bottom">
                        <strong>₹${item.price}</strong>
                        <button class="small-button"
                            onclick="addToCart(${currentRestaurant.id}, ${item.id})">
                            + Add
                        </button>
                    </div>
                </div>
            </article>
        `).join("");

    showPage("menu");
}


// CART

function addToCart(restaurantId, itemId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    const item = restaurant.items.find(food => food.id === itemId);
    const existingItem = cart.find(food => food.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            restaurant: restaurant.name,
            quantity: 1
        });
    }

    updateCartCount();
    alert(item.name + " added to your cart!");
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cartCount").textContent = count;
}

function openCart() {
    renderCart();
    document.getElementById("cartModal").classList.remove("hidden");
}

function closeCart() {
    document.getElementById("cartModal").classList.add("hidden");
}

function renderCart() {
    const container = document.getElementById("cartItems");

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add delicious food from our restaurants.</p>
            </div>`;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-row">
                <div>
                    <strong>${item.name}</strong>
                    <p>${item.restaurant} • ₹${item.price} each</p>
                    <strong>₹${item.price * item.quantity}</strong>
                </div>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartTotal").textContent = "₹" + total;
}

function changeQuantity(itemId, change) {
    const item = cart.find(food => food.id === itemId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== itemId);
    }

    updateCartCount();
    renderCart();
}


// DELIVERY ADDRESS

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food first.");
        return;
    }

    closeCart();
    showPage("address");
}

function renderSavedAddress() {
    const container = document.getElementById("savedAddressContainer");
    const continueButton = document.getElementById("continueToPaymentButton");

    if (!container || !continueButton) return;

    if (deliveryAddress) {
        container.innerHTML = `
            <div class="saved-address-card">
                <strong>📍 Saved Delivery Address</strong>
                <p>${deliveryAddress.name}</p>
                <p>${deliveryAddress.mobile}</p>
                <p>${deliveryAddress.house}, ${deliveryAddress.street}</p>
                <p>${deliveryAddress.area}, ${deliveryAddress.city}</p>
                <p>${deliveryAddress.state} - ${deliveryAddress.pincode}</p>
                ${deliveryAddress.landmark ? `<p>Landmark: ${deliveryAddress.landmark}</p>` : ""}
                <button type="button" class="small-button"
                    onclick="editDeliveryAddress()">Edit Address</button>
            </div>
        `;

        continueButton.disabled = false;
    } else {
        container.innerHTML = "";
        continueButton.disabled = true;
    }
}

function saveDeliveryAddress(event) {
    event.preventDefault();

    const address = {
        name: document.getElementById("addressName").value.trim(),
        mobile: document.getElementById("addressMobile").value.trim(),
        house: document.getElementById("addressHouse").value.trim(),
        street: document.getElementById("addressStreet").value.trim(),
        area: document.getElementById("addressArea").value.trim(),
        city: document.getElementById("addressCity").value.trim(),
        state: document.getElementById("addressState").value.trim(),
        pincode: document.getElementById("addressPincode").value.trim(),
        landmark: document.getElementById("addressLandmark").value.trim()
    };

    if (Object.values(address).some((value, index) =>
        index !== 8 && !value
    )) {
        alert("Please fill in all required address fields.");
        return;
    }

    if (!/^[0-9]{10}$/.test(address.mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!/^[0-9]{6}$/.test(address.pincode)) {
        alert("Please enter a valid 6-digit PIN code.");
        return;
    }

    deliveryAddress = address;

    localStorage.setItem(
        "foodieDeliveryAddress",
        JSON.stringify(deliveryAddress)
    );

    renderSavedAddress();

    alert("Delivery address saved successfully!");
}

function editDeliveryAddress() {
    if (!deliveryAddress) return;

    const fields = {
        addressName: deliveryAddress.name,
        addressMobile: deliveryAddress.mobile,
        addressHouse: deliveryAddress.house,
        addressStreet: deliveryAddress.street,
        addressArea: deliveryAddress.area,
        addressCity: deliveryAddress.city,
        addressState: deliveryAddress.state,
        addressPincode: deliveryAddress.pincode,
        addressLandmark: deliveryAddress.landmark
    };

    Object.entries(fields).forEach(([id, value]) => {
        const input = document.getElementById(id);
        if (input) input.value = value || "";
    });

    document.getElementById("addressForm").scrollIntoView({
        behavior: "smooth"
    });
}

function continueToPayment() {
    if (!deliveryAddress) {
        alert("Please save your delivery address first.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty.");
        showPage("restaurants");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("paymentTotal").textContent = "₹" + total;

    showPage("payment");
}


// PAYMENT CONFIRMATION

async function confirmPayment() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        showPage("restaurants");
        return;
    }

    if (!deliveryAddress) {
        alert("Please save your delivery address first.");
        showPage("address");
        return;
    }

    const selectedPayment = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedPayment) {
        alert("Please select a payment method.");
        return;
    }

    const paymentMethod = selectedPayment.value;
    const button = document.getElementById("confirmPaymentButton");

    button.disabled = true;
    button.textContent = "Processing...";

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                items: cart.map(item => ({
                    food_name: item.name,
                    restaurant_name: item.restaurant,
                    quantity: item.quantity
                })),
                payment_method: paymentMethod,
                payment_success: true,
                delivery_address: deliveryAddress
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to place order");
        }

        currentOrderId = result.order_id;

        document.getElementById("trackingOrderId").textContent =
            result.order_number || result.order_id;

        document.getElementById("trackingPayment").textContent =
            paymentMethod + " (" + result.payment_status + ")";

        document.getElementById("trackingTotal").textContent =
            "₹" + result.total_amount;

        document.getElementById("trackingRestaurant").textContent =
            [...new Set(cart.map(item => item.restaurant))].join(", ");

        document.getElementById("trackingItems").innerHTML =
            cart.map(item => `
                <p>${item.name} × ${item.quantity}
                — ₹${item.price * item.quantity}</p>
            `).join("");

        document.getElementById("trackingAddress").textContent =
            formatDeliveryAddress(deliveryAddress);

        cart = [];
        updateCartCount();

        await updateTrackingDisplay(currentOrderId);

        alert("Order confirmed successfully! Your delivery tracking is ready.");

        showPage("tracking");

    } catch (error) {
        alert("Unable to complete order: " + error.message);
    } finally {
        button.disabled = false;
        button.textContent = "Confirm Payment & Place Order";
    }
}

function formatDeliveryAddress(address) {
    if (!address) return "Address not available";

    return [
        address.name,
        address.mobile,
        address.house,
        address.street,
        address.area,
        address.city,
        address.state,
        address.pincode,
        address.landmark
    ].filter(Boolean).join(", ");
}


// DELIVERY TRACKING

async function updateTrackingDisplay(orderId) {
    const response = await fetch(
        `/api/orders/${orderId}/tracking`
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error || "Could not load tracking");
    }

    document.querySelectorAll(".tracking-stage").forEach((stage, index) => {
        const stageData = result.stages[index];

        stage.classList.toggle("completed", stageData.completed);
        stage.classList.toggle(
            "active",
            result.delivery_status === stageData.name
        );
    });

    document.getElementById("trackingPayment").textContent =
        result.payment_method + " (" + result.payment_status + ")";

    if (result.delivery_address) {
        document.getElementById("trackingAddress").textContent =
            typeof result.delivery_address === "string"
                ? result.delivery_address
                : formatDeliveryAddress(result.delivery_address);
    }
}

async function trackExistingOrder(orderId) {
    currentOrderId = orderId;

    try {
        const response = await fetch(`/api/orders/${orderId}/tracking`);
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to track order");
        }

        document.getElementById("trackingOrderId").textContent =
            result.order_number || result.order_id;

        document.getElementById("trackingPayment").textContent =
            result.payment_method + " (" + result.payment_status + ")";

        document.getElementById("trackingTotal").textContent =
            "₹" + result.total_amount;

        const order = orders.find(item => item.order_id === orderId);

        if (order) {
            document.getElementById("trackingRestaurant").textContent =
                [...new Set(order.items.map(item => item.restaurant))].join(", ");

            document.getElementById("trackingItems").innerHTML =
                order.items.map(item => `
                    <p>${item.name} × ${item.quantity}
                    — ₹${item.price * item.quantity}</p>
                `).join("");
        }

        const savedOrderAddress = result.delivery_address ||
            (order && order.delivery_address);

        document.getElementById("trackingAddress").textContent =
            typeof savedOrderAddress === "string"
                ? savedOrderAddress
                : savedOrderAddress
                    ? formatDeliveryAddress(savedOrderAddress)
                    : "Address not available";

        await updateTrackingDisplay(orderId);
        showPage("tracking");

    } catch (error) {
        alert(error.message);
    }
}


// MY ORDERS

async function renderOrders() {
    const container = document.getElementById("ordersList");
    container.innerHTML = "<p>Loading your orders...</p>";

    try {
        const response = await fetch("/api/orders");
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Could not load orders");
        }

        orders = result;

        if (orders.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🍽️</div>
                    <h2>No orders yet</h2>
                    <p>Your placed orders will appear here.</p>
                    <br>
                    <button class="primary-button" onclick="showPage('restaurants')">
                        Explore Restaurants
                    </button>
                </div>`;
            return;
        }

        container.innerHTML = orders.map(order => `
            <article class="order-card">
                <div class="order-top">
                    <div>
                        <h3>Order #${order.order_number}</h3>
                        <p>${order.order_date}</p>
                    </div>
                    <span class="order-status">${order.delivery_status || order.status}</span>
                </div>

                ${order.items.map(item => `
                    <p>${item.name} × ${item.quantity}
                    — ₹${item.price * item.quantity}</p>
                    <p><small>Restaurant: ${item.restaurant}</small></p>
                `).join("")}

                <p><strong>Payment:</strong>
                    ${order.payment_method || "Not available"}
                    (${order.payment_status || "Pending"})
                </p>

                <div class="card-bottom">
                    <strong>Total Amount</strong>
                    <strong>₹${order.total_amount}</strong>
                </div>

                <button class="primary-button full-button"
                    onclick="trackExistingOrder(${order.order_id})">
                    Track This Order
                </button>
            </article>
        `).join("");

    } catch (error) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Unable to load orders</h3>
                <p>${error.message}</p>
                <button class="primary-button" onclick="renderOrders()">Try Again</button>
            </div>`;
    }
}


// INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", () => {
    renderFeatured();
    renderRestaurants();
    updateCartCount();
});
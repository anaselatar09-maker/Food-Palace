// ====================== Custom Center Alert ====================== //
function showCustomAlert(message, title = "Food Palace", icon = "🍽️", redirectUrl = null) {
    let overlay = document.getElementById("custom-alert-overlay");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "custom-alert-overlay";
        overlay.className = "alert-overlay";
        overlay.innerHTML = `
            <div class="alert-box">
                <div id="alert-icon" class="alert-icon"></div>
                <h3 id="alert-title"></h3>
                <p id="alert-message"></p>
                <button id="alert-ok-btn" class="alert-btn">OK</button>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    document.getElementById("alert-title").textContent = title;
    document.getElementById("alert-message").textContent = message;
    document.getElementById("alert-icon").textContent = icon;
    overlay.classList.add("show");

    document.getElementById("alert-ok-btn").onclick = function() {
        overlay.classList.remove("show");
        if (redirectUrl) {
            window.location.href = redirectUrl;
        }
    };
}

// ====================== Menu Data & Display ====================== //
const box = document.getElementById("menu-box");

let menu = [
    {name: "Wara2 3nab", price: 150, amuont: "TaTagen Wara2 3nab", img: "Middle Eastern food/images.jpg", category: "MiddleEasternFood"},
    {name: "Kofta 1any", price: 500, amuont: "1 k.g", img: "Middle Eastern food/images (1).jpg", category: "MiddleEasternFood"},
    {name: "Hamam Mashwy", price: 215, amuont: "Ferd Hamam", img: "Middle Eastern food/images (2).jpg", category: "MiddleEasternFood"},
    {name: "Hamam Ma2ly", price: 200, amuont: "Ferd Hamam", img: "Middle Eastern food/images (3).jpg", category: "MiddleEasternFood"},
    {name: "Molo5ia", price: 50, amuont: "Tagen Molo5ia", img: "Middle Eastern food/images (4).jpg", category: "MiddleEasternFood"},
    {name: "Fraa5 Mashwya", price: 380, amuont: "Far5a Mashwya+Batats+Arz+(El-Sosat)", img: "Middle Eastern food/images (5).jpg", category: "MiddleEasternFood"},
    {name: "Ice Cream Chocolate", price: 20, amuont: "one ball ice cream chocolate", img: "desserts/one ball ice cream chocolate.jpg", category: "Desserts"},
    {name: "Ice Cream Chocolate", price: 40, amuont: "two balls ice cream chocolate", img: "desserts/two balls ice cream chocolate.jpg", category: "Desserts"},
    {name: "Ice cream Mango", price: 20, amuont: "one ball ice cream mango", img: "desserts/one ball ice cream mango.jpg", category: "Desserts"},
    {name: "Ice cream Mango", price: 40, amuont: "two balls ice cream mango", img: "desserts/two balls ice cream mango.jpg", category: "Desserts"},
    {name: "Ice Cream Pistachio", price: 20, amuont: "one ball ice cream pistachio", img: "desserts/one ball ice cream pistachio.jpg", category: "Desserts"},
    {name: "Ice Cream Pistachio", price: 40, amuont: "two balls ice cream pistachio", img: "desserts/two balls ice cream pistachio.jpg", category: "Desserts"},
    {name: "Ice Cream Strawberry", price: 20, amuont: "one ball ice cream strawberry", img: "desserts/one ball ice cream strawberry.jpg", category: "Desserts"},
    {name: "Ice Cream Strawberry", price: 40, amuont: "two balls ice cream strawberry", img: "desserts/two balls ice cream strawberry.jpg", category: "Desserts"},
    {name: "Ice Cream Vanila", price: 20, amuont: "one ball ice cream vanila", img: "desserts/one ball ice cream vanila.jpg", category: "Desserts"},
    {name: "Ice Cream Vanila", price: 40, amuont: "two balls ice cream vanila", img: "desserts/two balls ice cream vanila.jpg", category: "Desserts"},
    {name: "Iced Coffee", price: 60, amuont: "Caramel Iced Coffee", img: "drinks/Caramel Iced Coffee.jpg", category: "Drinks"},
    {name: "Iced Coffee", price: 50, amuont: "Iced Coffee Recipe", img: "drinks/Iced Coffee Recipe.jpg", category: "Drinks"},
    {name: "Ice Latte", price: 60, amuont: "Ice Caramel Latte", img: "drinks/Ice Caramel Latte.jpg", category: "Drinks"},
    {name: "Mango Milk Juice", price: 50, amuont: "Mango Milkshake", img: "drinks/MangoMilkshake.jpg", category: "Drinks"},
    {name: "Mango Milk Juice", price: 60, amuont: "Milk Coconut Mango", img: "drinks/Milk Coconut Mango.jpg", category: "Drinks"},
    {name: "Mango Milk Juice", price: 65, amuont: "Milk Mango Smoothy", img: "drinks/Milk Mango Smoothy.jpg", category: "Drinks"},
    {name: "Strawberry Milk Juice", price: 70, amuont: "Strawberry Cheesecake Smoothie", img: "drinks/Strawberry Cheesecake Smoothie.jpg", category: "Drinks"},
    {name: "Strawberry Milk Juice", price: 50, amuont: "Strawberry Milkshake", img: "drinks/Strawberry Milkshake.jpg", category: "Drinks"},
    {name: "Baked Sausage pasta", price: 70, amuont: "Baked Sausage Mac and Cheese pasta", img: "pasta/Baked Sausage Mac and Cheese.jpg", category: "Pasta"},    
    {name: "Creamy Chicken & Mushroom Rigatoni", price: 80, amuont: "Creamy Chicken & Mushroom Rigatoni", img: "pasta/Creamy Chicken & Mushroom Rigatoni.jpg", category: "Pasta"},    
    {name: "Creamy Primavera Penne", price: 80, amuont: "Creamy Primavera Penne", img: "pasta/Creamy Primavera Penne.jpg", category: "Pasta"},    
    {name: "Creamy Sausage & Spinach Penne", price: 90, amuont: "Creamy Sausage & Spinach Penne", img: "pasta/Creamy Sausage & Spinach Penne.jpg", category: "Pasta"},    
    {name: "Creamy Sun-Dried Tomato & Olive Penne", price: 120, amuont: "Creamy Sun-Dried Tomato & Olive Penne", img: "pasta/Creamy Sun-Dried Tomato & Olive Penne.jpg", category: "Pasta"},    
    {name: "Creamy Tomato Basil Fusilli", price: 130, amuont: "Creamy Tomato Basil Fusilli", img: "pasta/Creamy Tomato Basil Fusilli.jpg", category: "Pasta"},    
    {name: "Creamy Tomato Basil Rigatoni", price: 70, amuont: "Creamy Tomato Basil Rigatoni", img: "pasta/Creamy Tomato Basil Rigatoni.jpg", category: "Pasta"},    
    {name: "Penne Arrabbiata", price: 80, amuont: "Penne Arrabbiata", img: "pasta/Penne Arrabbiata.jpg", category: "Pasta"},    
    {name: "Spaghetti Bolognes", price: 90, amuont: "Spaghetti Bolognes", img: "pasta/Spaghetti Bolognes.jpg", category: "Pasta"},    
    {name: "Spaghetti Marinara", price: 120, amuont: "Spaghetti Marinara", img: "pasta/Spaghetti Marinara.jpg", category: "Pasta"},
    {name: "BBQ Chicken Pizza", price: 120, amuont: "", img: "pizza/BBQ Chicken Pizza.jpg", category: "Pizza"},       
    {name: "Margherita Pizza", price: 140, amuont: "Mozzarella & Tomato Sauce", img: "pizza/Margherita Pizza.jpg", category: "Pizza"},      
    {name: "Meat Lovers Supreme Pizza with Arugula", price: 160, amuont: "Meat Lovers Supreme Pizza with Arugula", img: "pizza/Meat Lovers  Supreme Pizza with Arugula.jpg", category: "Pizza"},       
    {name: "Mix Cheese Pizza", price: 130, amuont: "Mix Cheese Pizza", img: "pizza/Mix Cheese Pizza.webp", category: "Pizza"},       
    {name: "Neapolitan Margherita Pizza", price: 110, amuont: "Neapolitan Margherita Pizza", img: "pizza/Neapolitan Margherita Pizza.jpg", category: "Pizza"},       
    {name: "Pepperoni Pizza", price: 150, amuont: "Pepperoni Pizza", img: "pizza/Pepperoni Pizza.jpg", category: "Pizza"}       
];

let cart = JSON.parse(sessionStorage.getItem('checkoutCart')) || [];

function displayMenu(items) {
    if (!box) return;
    box.innerHTML = "";

    items.forEach(function(meal) {
        const imageSrc = meal.img || "resturant photo/download.jpg";
        const originalIndex = menu.indexOf(meal);

        box.innerHTML += `
           <div class="card">
            <div class="upper">
                <img src="${imageSrc}" alt="${meal.name}">
                <span class="icon">❤️</span>
            </div>
            <h4>${meal.name}</h4>
            <p>${meal.amuont}</p>
            <div class="lower">
                <span class="price">${meal.price} EGP</span>
                <button onclick="addToCart(${originalIndex})">Add To Cart</button>
            </div>
           </div>
        `;
    });
}

// ====================== Cart & Order Functions ====================== //
function showCart() {
    const cartBox = document.getElementById("cart-box");
    const total = document.getElementById("total");
    if (!cartBox || !total) return;

    cartBox.innerHTML = "";
    let sum = 0;

    if (cart.length === 0) {
        cartBox.innerHTML = `<p>Your cart is empty!</p>`;
    }

    cart.forEach(function(meal, i) {
        sum += meal.price * meal.qty;
        cartBox.innerHTML += `
            <div class="cart-item">
                <div class="cart-product">
                    <img src="${meal.img}" alt="${meal.name}">
                    <div>
                        <h3>${meal.name}</h3>
                        <p>${meal.amuont}</p>
                        <p><strong>${meal.price * meal.qty} EGP</strong></p>
                    </div>
                </div>
                <div class="quantity-buttons">
                    <button onclick="changeQty(${i}, -1)">-</button>
                    <span>${meal.qty}</span>
                    <button onclick="changeQty(${i}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    });

    total.innerHTML = sum + " EGP";
    sessionStorage.setItem('checkoutCart', JSON.stringify(cart));
}

function addToCart(i) {
    const found = cart.find(function(meal) {
        return meal.name === menu[i].name && meal.amuont === menu[i].amuont;
    });

    if (found) {
        found.qty += 1;
    } else {
        cart.push({
            name: menu[i].name,
            amuont: menu[i].amuont,
            price: menu[i].price,
            img: menu[i].img || "Middle Eastern food/images.jpg",
            qty: 1
        });
    }
    showCart();
}

function addOfferToCart() {
    const found = cart.find(meal => meal.name === "Special Family Meal");
    if (found) {
        found.qty += 1;
    } else {
        cart.push({
            name: "Special Family Meal",
            amuont: "2 Pizza, 2 Burgers, 2 Fries, 2 Drinks",
            price: 600,
            img: "resturant photo/download.jpg",
            qty: 1
        });
    }
    showCart();
    showCustomAlert("Special Family Meal added to your cart!", "Added to Cart", "🎉");
}

function changeQty(i, change) {
    cart[i].qty += change;
    if (cart[i].qty < 1) {
        cart.splice(i, 1);
    }
    showCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    showCart();
}

function filterMenu(category) {
    if (category === "All") {
        displayMenu(menu);
    } else {
        let filteredMenu = menu.filter(meal => meal.category === category);
        displayMenu(filteredMenu);
    }
}

function goToCheckout() {
    if (cart.length === 0) {
        showCustomAlert("Please add a meal first!", "Empty Cart", "🛒");
        return;
    }
    sessionStorage.setItem('checkoutCart', JSON.stringify(cart));
    window.location.href = 'index1.html';
}

function sendOrder() {
    goToCheckout();
}

function placeDirectOrder() {
    if (cart.length === 0) {
        showCustomAlert("Please add a meal first!", "Empty Cart", "🛒");
        return;
    }
    showCustomAlert("Thank you! Your order has been placed successfully!", "Order Confirmed", "✅");
    cart = [];
    sessionStorage.removeItem('checkoutCart');
    showCart();
}

if (box) {
    showCart();
    displayMenu(menu);
}

// ====================== Visa Cards System ====================== //
function getCards() {
    let cards = JSON.parse(localStorage.getItem('foodPalaceCards'));
    if (!cards) {
        cards = [
            { id: 1, name: "Visa Gold", theme: "gold", number: "1111 2222 3333 4444", balance: 50000, spent: 0, transactions: [] },
            { id: 2, name: "Visa Platinum", theme: "platinum", number: "5555 6666 7777 8888", balance: 100000, spent: 0, transactions: [] },
            { id: 3, name: "Visa Black", theme: "black", number: "9999 0000 1111 2222", balance: 200000, spent: 0, transactions: [] }
        ];
        localStorage.setItem('foodPalaceCards', JSON.stringify(cards));
    }
    return cards;
}

function saveCards(cards) {
    localStorage.setItem('foodPalaceCards', JSON.stringify(cards));
}

// ====================== Payment Page (index1.html) ====================== //
const paymentAmountElement = document.getElementById('proceding-payment-amount');
const paymentFormElement = document.getElementById('proceding-payment-form');

if (paymentAmountElement && paymentFormElement) {
    const checkoutCart = JSON.parse(sessionStorage.getItem('checkoutCart')) || [];
    let totalCost = 0;

    checkoutCart.forEach(item => totalCost += (item.price * item.qty));
    paymentAmountElement.textContent = `${totalCost.toFixed(2)} EGP`;

    paymentFormElement.addEventListener('submit', (e) => {
        e.preventDefault();

        if (checkoutCart.length === 0) {
            showCustomAlert("Your cart is empty! Please add meals first.", "Empty Cart", "🛒", "index.html");
            return;
        }

        const enteredCardClean = document.getElementById('card_number').value.replace(/\s+/g, '');
        let cards = getCards();
        const selectedCard = cards.find(c => c.number.replace(/\s+/g, '') === enteredCardClean);

        if (!selectedCard) {
            showCustomAlert(
                "Invalid Card Number! Valid cards:\n• 1111 2222 3333 4444\n• 5555 6666 7777 8888\n• 9999 0000 1111 2222",
                "Card Not Found",
                "❌"
            );
            return;
        }

        if (selectedCard.balance < totalCost) {
            showCustomAlert(
                `Insufficient funds on ${selectedCard.name}!\nCurrent Balance: ${selectedCard.balance.toLocaleString()} EGP`,
                "Payment Declined",
                "⚠️"
            );
            return;
        }

        selectedCard.balance -= totalCost;
        selectedCard.spent += totalCost;

        const itemsSummary = checkoutCart.map(item => `${item.qty}x ${item.name}`).join(", ");
        const orderId = "#FP" + Math.floor(100000 + Math.random() * 900000);

        selectedCard.transactions.unshift({
            orderId: orderId,
            place: "Food Palace Restaurant",
            items: itemsSummary,
            amount: totalCost,
            date: new Date().toLocaleString()
        });

        saveCards(cards);
        sessionStorage.removeItem('checkoutCart');

        showCustomAlert(
            `Deducted ${totalCost.toFixed(2)} EGP from ${selectedCard.name}\nOrder ID: ${orderId}\nRemaining Balance: ${selectedCard.balance.toLocaleString()} EGP`,
            "Payment Successful!",
            "✅",
            "index.html"
        );
    });
}

// ====================== My Cards Page (cards.html) ====================== //
const cardsGrid = document.getElementById('cards-grid');

if (cardsGrid) {
    function renderCards() {
        const cards = getCards();
        cardsGrid.innerHTML = "";
        cards.forEach(card => {
            cardsGrid.innerHTML += `
                <div class="bank-card ${card.theme}" onclick="showCardDetails(${card.id}, this)">
                    <div class="card-type">
                        <span>${card.name}</span>
                        <span>VISA 💳</span>
                    </div>
                    <div class="card-num-display">${card.number}</div>
                    <div class="card-balance-label">Available Balance</div>
                    <div class="card-balance-val">${card.balance.toLocaleString()} EGP</div>
                </div>
            `;
        });
    }

    window.showCardDetails = function(cardId, cardElement) {
        document.querySelectorAll('.bank-card').forEach(el => el.classList.remove('active'));
        if (cardElement) cardElement.classList.add('active');

        const cards = getCards();
        const card = cards.find(c => c.id === cardId);
        if (!card) return;

        const panel = document.getElementById('card-details-panel');
        panel.style.display = 'block';

        document.getElementById('detail-card-title').textContent = `${card.name} (${card.number})`;
        document.getElementById('detail-balance').textContent = `${card.balance.toLocaleString()} EGP`;
        document.getElementById('detail-spent').textContent = `${card.spent.toLocaleString()} EGP`;

        const txList = document.getElementById('transactions-list');
        txList.innerHTML = "";

        if (card.transactions.length === 0) {
            txList.innerHTML = `<p style="text-align:center; padding: 15px; color:#555;">No transactions made with this card yet.</p>`;
        } else {
            card.transactions.forEach(tx => {
                txList.innerHTML += `
                    <div class="tx-item">
                        <div class="tx-info">
                            <h4>📍 Place: ${tx.place} — <small>${tx.orderId}</small></h4>
                            <p>🍽️ <strong>Items Purchased:</strong> ${tx.items}</p>
                            <p>🕒 <strong>Date & Time:</strong> ${tx.date}</p>
                        </div>
                        <div class="tx-amount">- ${tx.amount.toLocaleString()} EGP</div>
                    </div>
                `;
            });
        }

        panel.scrollIntoView({ behavior: 'smooth' });
    };

    renderCards();
}

// ====================== Secret Access to My Cards (PIN: 1236) ====================== //
const SECRETPIN = "1236";

function openSecretCards() {
    const enteredPin = prompt("🔒 Enter Secret PIN to access My Cards:");
    if (enteredPin === SECRETPIN) {
        window.location.href = "cards.html";
    } else if (enteredPin !== null) {
        showCustomAlert("Wrong PIN! Access Denied.", "Security Alert", "🚫");
    }
}

document.addEventListener("keydown", function(e) {
    if (e.ctrlKey && e.shiftKey && (e.key === "M" || e.key === "m")) {
        e.preventDefault();
        openSecretCards();
    }
});

const headerTitle = document.querySelector("header#home h1");
if (headerTitle) {
    let clickCount = 0;
    let clickTimer = null;

    headerTitle.addEventListener("click", function() {
        clickCount++;
        clearTimeout(clickTimer);
        if (clickCount === 3) {
            clickCount = 0;
            openSecretCards();
        } else {
            clickTimer = setTimeout(() => { clickCount = 0; }, 800);
        }
    });
}

function secretResetCards() {
    const enteredPin = prompt("🔒 Enter Secret PIN to RESET all cards:");
    if (enteredPin === SECRETPIN) {
        localStorage.removeItem("foodPalaceCards");
        showCustomAlert(
            "All cards have been restored to 50,000 EGP, 100,000 EGP, and 200,000 EGP!",
            "Cards Reset",
            "🔄",
            "cards.html"
        );
    } else if (enteredPin !== null) {
        showCustomAlert("Wrong PIN! Reset Denied.", "Security Alert", "🚫");
    }
}

document.addEventListener("keydown", function(e) {
    if (e.ctrlKey && e.shiftKey && (e.key === "M" || e.key === "m")) {
        e.preventDefault();
        openSecretCards();
    }
    if (e.ctrlKey && e.shiftKey && (e.key === "R" || e.key === "r")) {
        e.preventDefault();
        secretResetCards();
    }
});

let clickCount = 0;
let clickTimer = null;

document.addEventListener("click", function(e) {
    if (e.target.closest("header#home h1")) {
        clickCount++;
        clearTimeout(clickTimer);
        if (clickCount === 3) {
            clickCount = 0;
            if (document.getElementById("cards-grid")) {
                secretResetCards();
            } else {
                openSecretCards();
            }
        } else {
            clickTimer = setTimeout(() => { clickCount = 0; }, 800);
        }
    }
});

if (headerTitle) {
    let clickCount = 0;
    let clickTimer = null;

    headerTitle.addEventListener("click", function() {
        clickCount++;
        clearTimeout(clickTimer);
        if (clickCount === 3) {
            clickCount = 0;
            if (document.getElementById("cards-grid")) {
                secretResetCards();
            } else {
                openSecretCards();
            }
        } else {
            clickTimer = setTimeout(() => { clickCount = 0; }, 800);
        }
    });
}
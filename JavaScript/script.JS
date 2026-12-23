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
    {name: "Meat Lovers  Supreme Pizza with Arugula", price: 160, amuont: "Meat Lovers  Supreme Pizza with Arugula", img: "pizza/Meat Lovers  Supreme Pizza with Arugula.jpg", category: "Pizza"},       
    {name: "Mix Cheese Pizza", price: 130, amuont: "Mix Cheese Pizza", img: "pizza/Mix Cheese Pizza.webp", category: "Pizza"},       
    {name: "Neapolitan Margherita Pizza", price: 110, amuont: "Neapolitan Margherita Pizza", img: "pizza/Neapolitan Margherita Pizza.jpg", category: "Pizza"},       
    {name: "Pepperoni Pizza.jpg", price: 150, amuont: "Pepperoni Pizza.jpg", img: "pizza/Pepperoni Pizza.jpg", category: "Pizza"},       
];

let cart = [];

box.innerHTML = "";

function displayMenu(items) {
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
                <span class="price">${meal.price} L.E.</span>
                <button onclick="addToCart(${originalIndex})">Add To Cart</button>
            </div>
           </div>
        `;
    });
}

function showCart() {
    const cartBox = document.getElementById("cart-box");
    const total = document.getElementById("total");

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
                <button class="remove-btn" onclick="removeItem(${i})">
                    Remove
                </button>
            </div>
        `;
    });

    total.innerHTML = sum + " EGP";
}

function addToCart(i) {
    const found = cart.find(function(meal) {
        return meal.name === menu[i].name && meal.amuont === menu[i].amuont;
    });

    if (found) {
        found.qty = found.qty + 1;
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

function changeQty(i, change) {
    cart[i].qty = cart[i].qty + change;
    if (cart[i].qty < 1) {
        cart.splice(i, 1);
    }
    showCart();
}

function removeItem(i) {
    cart.splice(i, 1);
    showCart();
}

//===================================================//
//Filter Categories.
function filterMenu(category) {
    if (category === "All") {
        displayMenu(menu)
    } else {
        let filteredMenu = menu.filter(function(meal) {
            return meal.category === category
        })
        displayMenu(filteredMenu)
    }
}

function sendOrder(){
    if (cart.length === 0) {
        alert("Please add a meal first!!!");
        return;
    }
    document.getElementById("success").style.display = "flex";
    cart = [];
    showCart();
}

function closePopup() {
    document.getElementById("success").style.display = "none";
}

showCart();
displayMenu(menu);
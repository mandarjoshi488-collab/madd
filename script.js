let menu = [
  {
    name: "Pizza",
    price: 10,
    image: "https://images.unsplash.com/photo-1601924582975-7e2a1d36c6a2"
  },
  {
    name: "Burger",
    price: 8,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
  },
  {
    name: "Pasta",
    price: 12,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
  },
  {
    name: "Salad",
    price: 6,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  }
];

let cart = [];

function displayMenu() {
  let menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  menu.forEach((item, index) => {
    menuDiv.innerHTML += `
      <div class="menu-card">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(menu[index]);
  updateCart();
}

function updateCart() {
  let cartList = document.getElementById("cart");
  let total = 0;
  cartList.innerHTML = "";

  cart.forEach(item => {
    total += item.price;
    cartList.innerHTML += `<li>${item.name} - $${item.price}</li>`;
  });

  document.getElementById("total").innerText = total;
}

function placeOrder() {
  let type = document.getElementById("orderType").value;

  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  document.getElementById("confirmation").innerText =
    "✅ Order placed successfully! Type: " + type;

  cart = [];
  updateCart();
}

function addMenuItem() {
  let name = document.getElementById("newItem").value;
  let price = document.getElementById("newPrice").value;
  let image = document.getElementById("newImage").value;

  if (name && price && image) {
    menu.push({
      name: name,
      price: parseInt(price),
      image: image
    });

    displayMenu();
    alert("New Item Added!");
  }
}

displayMenu();
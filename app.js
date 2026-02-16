let cart = [];

window.onload = function () {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    renderCart();
  }

  if (getCookie("discount") === "true") {
    showDiscount();
  }
};

function addToCart(name, price) {
  cart.push({ name, price });

  localStorage.setItem("cart", JSON.stringify(cart));

  if (cart.length > 10) {
    document.cookie = "discount=true; path=/";
    showDiscount();
  }

  renderCart();
}

function renderCart() {
  const cartList = document.getElementById("cartList");
  const totalEl = document.getElementById("total");
  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} – ${item.price}₾ 
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartList.appendChild(li);
  });

  if (getCookie("discount") === "true") {
    total = total * 0.9;
  }

  totalEl.innerText = "Total: " + total + "₾";

  localStorage.setItem("cart", JSON.stringify(cart));
}


function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// კალათის გასუფთავება
function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  document.cookie = "discount=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.getElementById("discountMessage").innerText = "";
  renderCart();
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    const parts = cookies[i].split("=");
    if (parts[0] === name) return parts[1];
  }
  return null;
}

function showDiscount() {
  document.getElementById("discountMessage").innerText = "🎉 10% ფასდაკლება!";
}

const products = [
    { id: 1, name: "Kaos Casual", price: 85000, img: "https://via.placeholder.com/300" },
    { id: 2, name: "Hoodie Premium", price: 185000, img: "https://via.placeholder.com/300" },
    { id: 3, name: "Kemeja Modern", price: 150000, img: "https://via.placeholder.com/300" }
];

const productList = document.getElementById("productList");
const cartBtn = document.getElementById("cartBtn");
const cartBox = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

let cart = [];

products.forEach(p => {
    productList.innerHTML += `
    <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>Rp ${p.price.toLocaleString()}</p>
        <button onclick="addToCart(${p.id})">Tambah</button>
    </div>`;
});

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        cartItems.innerHTML += `<li>${item.name}</li>`;
    });

    totalEl.textContent = "Rp " + total.toLocaleString();
    cartCount.textContent = cart.length;
}

cartBtn.onclick = () => {
    cartBox.classList.toggle("show");
};

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");
const cart = [];

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.price} ريال</p>
    <button onclick="addToCart(${product.id})">أضف للسلة</button>
  `;
  productsContainer.appendChild(div);
});

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  renderCart();
}

function renderCart() {
  cartContainer.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price} ريال`;
    cartContainer.appendChild(li);
  });
}
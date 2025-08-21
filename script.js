const products = [
    { id: 1, name: "Samsung Galaxy S21", price: 59999, image: "https://via.placeholder.com/150" },
    { id: 2, name: "Apple iPhone 13", price: 69999, image: "https://via.placeholder.com/150" },
    { id: 3, name: "Realme Narzo 50", price: 13999, image: "https://via.placeholder.com/150" },
    { id: 4, name: "Redmi Note 11", price: 11999, image: "https://via.placeholder.com/150" }
];

let cartCount = 0;

const productList = document.getElementById("product-list");

products.forEach(product => {
    const productEl = document.createElement("div");
    productEl.className = "product";
    productEl.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart()">Add to Cart</button>
    `;
    productList.appendChild(productEl);
});

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").textContent = cartCount;
}
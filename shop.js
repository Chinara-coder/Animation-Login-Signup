const productsContainer = document.getElementById("products");

async function loadProducts() {
    try {
        const res = await fetch("http://localhost:3000/products");
        const data = await res.json();

        productsContainer.innerHTML = data
            .map(item => `
                <div class="card">
                    <img src="${item.image}" alt="${item.title}">
                    <h3>${item.title}</h3>
                    <p>${item.price} AZN</p>
                </div>
            `)
            .join("");

    } catch (error) {
        productsContainer.innerHTML = "<p>Məhsullar yüklənmədi!</p>";
    }
}

loadProducts();

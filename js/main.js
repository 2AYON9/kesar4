// ==============================
// DYNAMIC PRODUCT CATALOGUE
// ==============================

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Display Products

function displayProducts(category = "all") {

    productGrid.innerHTML = "";

    const filteredProducts = category === "all"
        ? products
        : products.filter(product => product.category === category);

    if (filteredProducts.length === 0) {
        productGrid.textContent = "More flavours coming soon!";
        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "catalogue-card";

        card.innerHTML = `
            <div class="catalogue-image"
                 style="background-color: ${product.color}">

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

            </div>

            <div class="catalogue-info">

                <h3>${product.name}</h3>

                <div class="catalogue-details">

                    <span class="catalogue-quantity">
                        ${product.quantity}
                    </span>

                    <span class="catalogue-price">
                        ₹${product.price}
                    </span>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

// Category Filtering

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts(button.dataset.category);

    });

});

// Initial Display

if (productGrid) {
    displayProducts();
}
// Mobile Navigation

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            navLinks.classList.contains("active")
        );

    });

}
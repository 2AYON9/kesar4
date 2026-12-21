// ==============================
// DYNAMIC PRODUCT CATALOGUE
// ==============================

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Display Products

function displayProducts(category = "all", search = "") {

    productGrid.innerHTML = "";

    const filteredProducts = products.filter(product => {

    const matchesCategory =
        category === "all" ||
        product.category === category;

    const matchesSearch =
        product.name.toLowerCase()
        .includes(search.trim().toLowerCase());

    return matchesCategory && matchesSearch;

});

    if (filteredProducts.length === 0) {
        productGrid.textContent = search.trim()
    ? "No products found."
    : "Coming soon!";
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

       displayProducts(
    button.dataset.category,
    document.getElementById("productSearch")?.value || ""
);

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
// ==========================
// CATEGORY SCROLL NAVIGATION
// ==========================

const categoryRow = document.querySelector(".category-filters");
const prevArrow = document.querySelector(".filter-prev");
const nextArrow = document.querySelector(".filter-next");

if (categoryRow && prevArrow && nextArrow) {

    function updateArrows() {

        const maxScroll =
            categoryRow.scrollWidth - categoryRow.clientWidth;

        prevArrow.hidden = categoryRow.scrollLeft <= 2;

        nextArrow.hidden =
            categoryRow.scrollLeft >= maxScroll - 2;
    }

    nextArrow.addEventListener("click", () => {
        categoryRow.scrollBy({
            left: 180,
            behavior: "smooth"
        });
    });

    prevArrow.addEventListener("click", () => {
        categoryRow.scrollBy({
            left: -180,
            behavior: "smooth"
        });
    });

    categoryRow.addEventListener("scroll", updateArrows);

    window.addEventListener("resize", updateArrows);
    window.addEventListener("load", updateArrows);

    updateArrows();
}
// ==========================
// PRODUCT SEARCH
// ==========================

const searchContainer = document.querySelector(".product-search");
const searchToggle = document.querySelector(".search-toggle");
const searchInput = document.getElementById("productSearch");

if (searchContainer && searchToggle && searchInput && productGrid) {

    function searchProducts() {

        const activeCategory =
            document.querySelector(".filter-btn.active")
            ?.dataset.category || "all";

        displayProducts(activeCategory, searchInput.value);
    }

    searchToggle.addEventListener("click", () => {

        const isOpen = searchContainer.classList.toggle("open");

        searchToggle.setAttribute("aria-expanded", isOpen);

        searchToggle.setAttribute(
            "aria-label",
            isOpen ? "Close search" : "Open search"
        );

        if (isOpen) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            searchProducts();
        }

    });

    searchInput.addEventListener("input", searchProducts);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();
            searchInput.blur();

            document.getElementById("catalogue")
                .scrollIntoView({ behavior: "smooth" });

        }

        if (event.key === "Escape") {
            searchToggle.click();
        }

    });

}
// Close search when clicking outside

document.addEventListener("click", (event) => {

    if (
        searchContainer &&
        searchToggle &&
        searchContainer.classList.contains("open") &&
        !searchContainer.contains(event.target)
    ) {
        searchToggle.click();
    }

});

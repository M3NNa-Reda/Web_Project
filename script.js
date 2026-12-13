
let products = document.querySelectorAll(".product-card");

let filterButtons = document.querySelectorAll(".filter-buttons button");

let noProducts = document.querySelector(".no-products");


function filterProducts(category) {

    let visibleProducts = 0;

    products.forEach(function(product) {

        let productCategory = product.dataset.category;

        if (category === "All" || productCategory === category) {

            product.style.display = "block";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });

    if (visibleProducts === 0) {
        noProducts.style.display = "block";
    } else {
        noProducts.style.display = "none";
    }

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === category) {
            button.classList.add("active");
        }

    });

}


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let category = button.dataset.filter;

        filterProducts(category);

    });

});


let selectedCategory = decodeURIComponent(
    window.location.hash.substring(1)
);

if (
    selectedCategory === "skin-care" ||
    selectedCategory === "hair-care" ||
    selectedCategory === "body-care"
) {

    let formattedCategory = selectedCategory
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    filterProducts(formattedCategory);

} else {

    filterProducts("All");

}


document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".product-card");

    cards.forEach((card, index) => {
        const btn = card.querySelector("button");
        if (!btn) return;

        btn.addEventListener("click", () => {
            const name = card.querySelector("h2")?.innerText.trim() || "Product";
            const category = card.querySelector(".category-name")?.innerText.trim() || card.dataset.category || "";
            const priceText = card.querySelector(".price")?.innerText.trim() || "$0";
            const price = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
            const image = card.querySelector("img")?.getAttribute("src") || "";

            const selectedProduct = {
                id: index + 1,
                name,
                category,
                price,
                image
            };

            localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
            window.location.href = "productDetails.html";
        });
    });
});
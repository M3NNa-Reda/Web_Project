
// Get all product cards
let products = document.querySelectorAll(".product-card");

// Get all filter buttons
let filterButtons = document.querySelectorAll(".filter-buttons button");

// Get the no products message
let noProducts = document.querySelector(".no-products");


// Function to filter products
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

    // Show or hide no products message
    if (visibleProducts === 0) {
        noProducts.style.display = "block";
    } else {
        noProducts.style.display = "none";
    }

    // Update active button
    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === category) {
            button.classList.add("active");
        }

    });

}


// Add click event to filter buttons
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let category = button.dataset.filter;

        filterProducts(category);

    });

});


// Read category from URL
let selectedCategory = decodeURIComponent(
    window.location.hash.substring(1)
);

// Filter products when page opens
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
            const category = card.querySelector(".category-name")?.innerText.trim() || "";
            const priceText = card.querySelector(".price")?.innerText.trim() || "$0";
            const price = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
            const image = card.querySelector("img")?.getAttribute("src") || "";

            const paragraphs = Array.from(card.querySelectorAll("p"));
            const descPara = paragraphs.find(
                (p) => !p.classList.contains("price") && !p.classList.contains("category-name")
            );
            const usage = descPara ? descPara.innerText.trim() : "";

            const selectedProduct = {
                id: index + 1,
                name,
                category,
                price,
                qty: 1,
                image,
                usage,
                suitableFor: category === "Hair Care" ? "All hair types" : "All skin types",
                size: "Standard",
                directions: usage || "Use as part of your daily care routine."
            };

            localStorage.setItem("selectedProduct", JSON.stringify(selectedProduct));
            window.location.href = "productDetails.html";
        });
    });
});

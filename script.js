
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

const defaultProduct = {
    id: 1,
    name: "Hydrating Rose Serum",
    price: 18,
    image: "images/serum.jpg",
    size: "30 ml",
    suitableFor: "Dry & Sensitive Skin",
    details: "Lightweight fast-absorbing formula ideal under daily sunscreen and makeup."
};

const productDetailsData = {
    "Hydrating Rose Serum": {
        size: "30 ml",
        suitableFor: "Dry & Sensitive Skin",
        details: "Lightweight fast-absorbing formula ideal under daily sunscreen and makeup."
    },
    "Face Wash": {
        size: "150 ml",
        suitableFor: "Oily & Combination Skin",
        details: "Gentle daily cleanser that removes excess oil and impurities without drying out the skin."
    },
    "Moisturizer": {
        size: "50 ml",
        suitableFor: "All Skin Types",
        details: "Soft hydrating cream that helps keep skin smooth and nourished throughout the day."
    },
    "Shampoo": {
        size: "250 ml",
        suitableFor: "All Hair Types",
        details: "Cleanses hair and scalp effectively while leaving hair soft and manageable."
    },
    "Conditioner": {
        size: "250 ml",
        suitableFor: "Dry & Tangled Hair",
        details: "Smooths hair strands, reduces tangles, and adds softness after washing."
    },
    "Body Lotion": {
        size: "300 ml",
        suitableFor: "Dry Skin",
        details: "Rich yet fast-absorbing lotion that locks in moisture after showering."
    },
    "Body Scrub": {
        size: "200 ml",
        suitableFor: "Normal to Dry Skin",
        details: "Exfoliating scrub that buffs away dead skin cells for a smoother, brighter feel."
    }
};

const selectedProduct = JSON.parse(localStorage.getItem("selectedProduct")) || defaultProduct;

function toggleRow(rowId, spanId, text) {
    const row = document.getElementById(rowId);
    const span = document.getElementById(spanId);
    if (!row || !span) return;

    if (text && text.trim() !== "") {
        span.innerText = text;
        row.style.display = "block";
    } else {
        row.style.display = "none";
    }
}

function renderProductDetails() {
    const extra = productDetailsData[selectedProduct.name] || {};

    document.getElementById("prodImg").src = selectedProduct.image || "";
    document.getElementById("prodImg").alt = selectedProduct.name || "Product";
    document.getElementById("prodName").innerText = selectedProduct.name || "Product";
    document.getElementById("prodPrice").innerText = "$" + Number(selectedProduct.price || 0).toFixed(2);

    toggleRow("sizeRow", "prodSize", extra.size || selectedProduct.size);
    toggleRow("suitableRow", "prodSuitable", extra.suitableFor || selectedProduct.suitableFor);
    toggleRow("detailsRow", "prodDetails", extra.details || selectedProduct.details);
}

function addSelectedProductToCart() {
    const statusMsg = document.getElementById("statusMsg");
    const qtyToAdd = 1;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingIndex = cart.findIndex((item) => item.name === selectedProduct.name);

    if (existingIndex !== -1) {
        cart[existingIndex].qty = Number(cart[existingIndex].qty || 0) + qtyToAdd;
    } else {
        cart.push({
            name: selectedProduct.name,
            price: Number(selectedProduct.price) || 0,
            qty: qtyToAdd,
            image: selectedProduct.image || ""
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    if (statusMsg) {
        statusMsg.innerText = "Added to cart successfully!";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderProductDetails();
    const addBtn = document.getElementById("addToCartBtn");
    if (addBtn) {
        addBtn.addEventListener("click", addSelectedProductToCart);
    }
});
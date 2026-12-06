var cart = JSON.parse(localStorage.getItem("cart")) || [];

function showCart() {
    var itemsBox = document.getElementById("cartItems");
    itemsBox.innerHTML = "";
    var subtotal = 0;

    if (cart.length === 0) {
        itemsBox.innerHTML = "<p>Your cart is empty.</p>";
        document.getElementById("subtotal").innerText = "$0.00";
        document.getElementById("shipping").innerText = "$0.00";
        document.getElementById("total").innerText = "$0.00";
        return;
    }

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var itemTotal = item.price * item.qty;
        subtotal += itemTotal;

        itemsBox.innerHTML +=
            '<div class="cartItem">' +
                '<img src="' + item.image + '" alt="' + item.name + '" class="cartImg">' +
                '<div>' +
                    '<h2>' + item.name + '</h2>' +
                    '<p>$' + item.price.toFixed(2) + '</p>' +
                '</div>' +
                '<div>' +
                    '<button type="button" onclick="changeQty(' + i + ', -1)">-</button>' +
                    ' <span>' + item.qty + '</span> ' +
                    '<button type="button" onclick="changeQty(' + i + ', 1)">+</button>' +
                '</div>' +
                '<p>$' + itemTotal.toFixed(2) + '</p>' +
                '<button type="button" onclick="removeItem(' + i + ')">Remove</button>' +
            '</div>';
    }

    var shipping = 5;
    document.getElementById("subtotal").innerText = "$" + subtotal.toFixed(2);
    document.getElementById("shipping").innerText = "$" + shipping.toFixed(2);
    document.getElementById("total").innerText = "$" + (subtotal + shipping).toFixed(2);
}

function changeQty(index, amount) {
    cart[index].qty += amount;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

showCart();
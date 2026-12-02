const delivery_fee = 2.5;

let summaryItems = document.getElementById("summary-items");
let summarySubtotal = document.getElementById("summary-subtotal");
let summaryDelivery = document.getElementById("summary-delivery");
let summaryTotal = document.getElementById("summary-total");
let checkoutForm = document.getElementById("checkout-form");
let orderTypeInputs = document.querySelectorAll('input[name="order-type"]');


function summaryItemTemplate(item, data){
    return `
    <li class="summary-item">
        <picture>
            <source srcset="../Images/${data.images}.webp" type="image/webp">
            <img src="../Images/${data.images}.png" alt="" width="800" height="800">
        </picture>
        <div class="summary-item-info">
            <span class="summary-item-name">${data.name}</span>
            <span class="summary-item-meta">×${item.quantity}</span>
        </div>
        <span class="summary-item-price">€${(data.price * item.quantity).toFixed(2)}</span>
    </li>
    `
}


function renderSummary(){
    let subtotal = 0;

    summaryItems.innerHTML = cart.map(function(item){
        const data = products.find(function(product){
            return product.name == item.name;
        });
        if (!data) return "";
        subtotal += data.price * item.quantity;
        return summaryItemTemplate(item, data);
    }).join("");

    const isDelivery = document.querySelector('input[name="order-type"]:checked').value == "delivery";
    const delivery = subtotal > 0 && isDelivery ? delivery_fee : 0;

    summarySubtotal.textContent = "€" + subtotal.toFixed(2);
    summaryDelivery.textContent = "€" + delivery.toFixed(2);
    summaryTotal.textContent = "€" + (subtotal + delivery).toFixed(2);
}


orderTypeInputs.forEach(function (input) {
    input.addEventListener("change", renderSummary);
});

checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length == 0) {
        showNotice("Basket empty", "Nothing to order yet", "Add something from the menu first", false);
        return;
    }

    const isDelivery = document.querySelector('input[name="order-type"]:checked').value == "delivery";
    const firstName = document.getElementById("first-name").value.trim();

    showNotice(
        "Order placed",
        "Thank you, " + firstName + "!",
        isDelivery ? "Delivery in about 40 minutes" : "Collection ready in 20 minutes",
        true
    );
    clearCart();
    saveCart();
    renderSummary();
});

renderSummary();

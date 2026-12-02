let miniRoot = document.querySelector("site-header").getAttribute("root") ?? "";
let miniCartLink = document.getElementById("cart");
let miniCount = miniCartLink.querySelector("span");
let miniQuery = window.matchMedia("(min-width: 64em)");
let miniBasket = document.createElement("div");

miniBasket.id = "mini-basket";
miniBasket.setAttribute("aria-label", "Your basket");
document.querySelector("header").appendChild(miniBasket);


function miniItemTemplate(item, data){
    return `
    <div class="mini-basket-item">
        <picture>
            <source srcset="${miniRoot}Images/${data.images}.webp" type="image/webp">
            <img src="${miniRoot}Images/${data.images}.png" alt="">
        </picture>
        <div>
            <span class="mini-basket-name">${data.name}</span>
            <span class="mini-basket-price">${item.quantity} × €${data.price.toFixed(2)}</span>
        </div>
        <span class="mini-basket-line">€${(data.price * item.quantity).toFixed(2)}</span>
    </div>
    `
}


function renderMiniBasket(){
    let count = 0;
    let total = 0;

    const rows = cart.map(function(item){
        const data = products.find(function(product){
            return product.name == item.name;
        });
        if (!data) return "";
        count += item.quantity;
        total += data.price * item.quantity;
        return miniItemTemplate(item, data);
    }).join("");

    miniCount.textContent = "Basket(" + count + ")";

    miniBasket.innerHTML = count ? `
        <h2>Your basket</h2>
        <div class="mini-basket-items">${rows}</div>
        <div class="mini-basket-total">
            <span>Subtotal</span>
            <span>€${total.toFixed(2)}</span>
        </div>
        <a class="mini-basket-checkout" href="${miniRoot}Pages/checkout.html">Checkout</a>
    ` : `
        <h2>Your basket</h2>
        <p>Your basket is empty</p>
    `;
}


function setMiniBasketOpen(isOpen){
    miniBasket.classList.toggle("open", isOpen);
    miniCartLink.setAttribute("aria-expanded", isOpen);
}


miniCartLink.setAttribute("aria-haspopup", "true");
miniCartLink.setAttribute("aria-expanded", "false");


miniCartLink.addEventListener("click", function (event) {
    if (!miniQuery.matches) return;
    event.preventDefault();
    setMiniBasketOpen(!miniBasket.classList.contains("open"));
});


document.addEventListener("click", function (event) {
    if (!miniBasket.contains(event.target) && !miniCartLink.contains(event.target)) {
        setMiniBasketOpen(false);
    }
});


document.addEventListener("keydown", function (event) {
    if (event.key == "Escape") {
        setMiniBasketOpen(false);
    }
});


document.addEventListener("cart-change", renderMiniBasket);

renderMiniBasket();

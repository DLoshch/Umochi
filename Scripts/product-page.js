let params = new URLSearchParams(window.location.search);
let product = products.find(function(item){
    return item.name == params.get("name");
});

let categoryLabels = {
    sushi: "Sushi & Rolls",
    starters: "Starters",
    ramen: "Ramen & Wok",
    desserts: "Desserts",
    drinks: "Drinks",
};

let productSource = document.querySelector("#product-image source");
let productImage = document.querySelector("#product-image img");
let productCategory = document.getElementById("product-category");
let productTitle = document.getElementById("product-title");
let productPrice = document.getElementById("product-price");
let productDescription = document.getElementById("product-description");
let quantityInput = document.getElementById("quantity");
let quantityButtons = document.querySelectorAll(".quantity-button");
let addButton = document.getElementById("add-to-order");
let addonsBox = document.getElementById("product-addons");
let ratingStars = document.querySelector("#product-rating [role=\"img\"]");
let ratingValue = document.querySelector("#product-rating > span:nth-child(2)");
let ratingCount = document.querySelector("#product-rating > span:nth-child(3)");
let ingredientsList = document.querySelector("#product-ingredients ul");
let allergensText = document.querySelector("#product-allergens p");


function getQuantity(){
    const quantity = parseInt(quantityInput.value);
    return quantity >= 1 ? quantity : 1;
}


function getAddonsPrice(){
    let price = 0;
    addonsBox.querySelectorAll("input:checked").forEach(function(input){
        const label = input.closest(".addon").querySelector(".addon-price").textContent;
        price += parseFloat(label.replace(/[^\d.]/g, ""));
    });
    return price;
}


function renderTotal(){
    addButton.textContent = "Add to order · €" + (product.price * getQuantity() + getAddonsPrice()).toFixed(2);
}


function joinList(items){
    if (items.length == 1) return items[0];
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}


function starTemplate(fill){
    return `
    <span class="star">
        <img src="../Icons/star.svg" alt="" width="16">
        <span class="star-fill" style="width: ${fill * 100}%">
            <img src="../Icons/star.svg" alt="" width="16">
        </span>
    </span>
    `
}


function renderRating(){
    ratingStars.setAttribute("aria-label", "Rated " + product.rating + " out of 5");
    ratingStars.innerHTML = [0, 1, 2, 3, 4].map(function(index){
        return starTemplate(Math.min(1, Math.max(0, product.rating - index)));
    }).join("");
    ratingValue.textContent = product.rating.toFixed(1);
    ratingCount.textContent = "(" + product.reviews + ")";
}


function randomProduct(category){
    const items = products.filter(function(item){
        return item.category == category && item.name != product.name;
    });
    return items[Math.floor(Math.random() * items.length)];
}


function addonTemplate(item){
    return `
    <label class="addon">
        <input type="checkbox" name="addons" value="${item.name}">
        <picture>
            <source srcset="../Images/${item.images}.webp" type="image/webp">
            <img src="../Images/${item.images}.png" alt="" width="800" height="800" loading="lazy">
        </picture>
        <span class="addon-name">${item.name}</span>
        <span class="addon-price">+€${item.price.toFixed(2)}</span>
    </label>
    `
}


function renderAddons(){
    addonsBox.querySelectorAll(".addon").forEach(function(addon){
        addon.remove();
    });
    addonsBox.insertAdjacentHTML("beforeend", addonTemplate(randomProduct("drinks")) + addonTemplate(randomProduct("desserts")));
}


function renderProduct(){
    document.title = "Umochi - " + product.name;
    productSource.srcset = "../Images/" + product.images + ".webp";
    productImage.src = "../Images/" + product.images + ".png";
    productImage.alt = product.name;
    productCategory.textContent = categoryLabels[product.category];
    productCategory.href = "menu.html?category=" + product.category;
    productTitle.textContent = product.name;
    productPrice.textContent = "€" + product.price.toFixed(2);
    productDescription.textContent = product.description;
    ingredientsList.innerHTML = product.ingredients.map(function(ingredient){
        return "<li>" + ingredient + "</li>";
    }).join("");
    allergensText.textContent = product.allergens.length
        ? "Contains " + joinList(product.allergens) + "."
        : "No major allergens.";
    renderRating();
    renderAddons();
    renderTotal();
}


quantityButtons[0].addEventListener("click", function () {
    quantityInput.value = Math.max(1, getQuantity() - 1);
    renderTotal();
});


quantityButtons[1].addEventListener("click", function () {
    quantityInput.value = Math.min(20, getQuantity() + 1);
    renderTotal();
});


quantityInput.addEventListener("input", renderTotal);


addonsBox.addEventListener("change", renderTotal);


addButton.addEventListener("click", function () {
    const quantity = getQuantity();
    const addons = addonsBox.querySelectorAll("input:checked");
    addToCart(product.name, quantity);
    addons.forEach(function(input){
        addToCart(input.value, 1);
    });
    saveCart();
    showToast(product.name, quantity, addons.length);
});


if (product) {
    renderProduct();
} else {
    window.location.replace("menu.html");
}

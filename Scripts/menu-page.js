let menuItems = document.getElementById("menu-items");
let categoryInputs = document.querySelectorAll('input[name="category"]');
let filterInputs = document.querySelectorAll('input[name="filter"]');
let searchBar = document.getElementById("search-bar");
let categories = ["sushi", "starters", "ramen", "desserts", "drinks"];
let summary = document.getElementById("menu-summary");
let orderBar = document.getElementById("order-bar");
let orderItems = document.getElementById("order-items");
let closeButton = document.getElementById("order-close");

let params = new URLSearchParams();
let state = {
    category: "all",
    filters: [],
    search: "",
}


function getParams(){
    params = new URLSearchParams(window.location.search);
    state.category = params.get("category") ?? "all";
    const rawFilter = params.get("filter");
    state.filters = rawFilter ? rawFilter.split(",").filter(Boolean) : [];
    state.search = params.get("search") ?? "";
    searchBar.value = state.search;
    render()
}


function filterFunc(product) {
    const matchesCategory =
        state.category === "all" || state.category === product.category;

    const productTags = Array.isArray(product.tags) ? product.tags : [];
    const matchesFilters = state.filters.every((filter) =>
        productTags.includes(filter)
    );

    const searchText = state.search.toLowerCase().trim();
    const productText = (product.name + " " + product.description).toLowerCase();
    const matchesSearch = productText.includes(searchText);

    return matchesCategory && matchesFilters && matchesSearch;
}


function productTemplate(product){
  return `
    <div class="menu-item">
        <div class="menu-item-media">
            <picture>
            <source srcset="../Images/${product.images.replace(/\.[^.]+$/, "")}.webp" type="image/webp">
            <img src="../Images/${product.images}" alt="${product.name}" loading="lazy">
            </picture>
        </div>
        <div class="menu-item-info">
            <h3><a href="product.html?name=${encodeURIComponent(product.name)}">${product.name}</a></h3>
            <p>${product.description}</p>
        </div>
        <div class="menu-item-actions">
            <span>€${product.price.toFixed(2)}</span>
            <button class="add-button" type="button" aria-label="Add ${product.name} to order">
            <img src="../Icons/plus.svg" alt="" width="16">
            </button>
        </div>
    </div>
  `
}


function sectionTemplate(category, items){
  return `
    <section class="menu-section">
        <h2>${category}</h2>
        <div class="menu-section-items">
            ${items.map(productTemplate).join("")}
        </div>
    </section>
  `
}


function buttonTemplate(button){
  `
    <button class="category-button" data-category="all">All</button>
  `
}


function render(){
    setChecked();

    const visible = products.filter(filterFunc);

    menuItems.innerHTML = categories.map(function(category){
        const items = visible.filter(function(product){
            return product.category === category;
        });
        return items.length ? sectionTemplate(category, items) : "";
    }).join("")
}


function setChecked(){
    categoryInputs.forEach(function(input){
        input.checked = input.value === state.category;
    });
    filterInputs.forEach(function(input){
        input.checked = state.filters.includes(input.value);
    });
}


categoryInputs.forEach(function (input) {
    input.addEventListener("change", function () {
        state.category = input.value;
        setParams();
    });
});


filterInputs.forEach(function (input) {
    input.addEventListener("change", function () {
        const index = state.filters.indexOf(input.value);
        if (input.checked && index === -1) {
            state.filters.push(input.value);
        } else if (!input.checked && index !== -1) {
            state.filters.splice(index, 1);
        }
        setParams();
    });
});


orderBar.addEventListener("click", function () {
    summary.showModal();
});


closeButton.addEventListener("click", function () {
    summary.close();
});


searchBar.addEventListener("input", function () {
    state.search = searchBar.value;
    setParams();
});


function setParams(){
    params.set("category", state.category);
    params.set("filter", state.filters)
    if (state.search) {
        params.set("search", state.search);
    } else {
        params.delete("search");
    }
    console.log(params.get("filter"));
    history.replaceState(null, "", "?" + params.toString());
    render();
}

function cartItemTemplate(cartItem){

    const data = products.find(function(product){
        return product.name == cartItem.name;
    });

    return `
    <div class="order-item">
        <picture>
            <source srcset="../Images/${data.images.replace(/\.[^.]+$/, "")}.webp" type="image/webp">
            <img src="../Images/${data.images}" alt="">
        </picture>
        <div class="order-item-data">
            <span class="order-item-name">${data.name}</span>
            <span class="order-item-price">${cartItem.quantity} × €${data.price.toFixed(2)}</span>
        </div>
        <span class="order-item-total">€${(data.price * cartItem.quantity).toFixed(2)}</span>
    </div>
    `
}

function loadCartItems(){
    getCart().forEach(function(item){
        orderItems.innerHTML += cartItemTemplate(item);
    })
}

products.forEach(function(product){
    addToCart(product.name, 1);
})

saveCart();

// loadCartItems();

getParams();
render();
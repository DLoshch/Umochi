const cart_key = "cart";
let cart = getCart();

function cartItem(INname, INquantity){
    this.name = INname;
    this.quantity = INquantity;
}

function getCart(){
    return JSON.parse(localStorage.getItem(cart_key)) ?? [];
}

function saveCart(){
    localStorage.setItem(cart_key, JSON.stringify(cart));
    document.dispatchEvent(new Event("cart-change"));
}

function addToCart(name, quantity){
    const existing = cart.find(function(item){
        return item.name == name;
    });

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push(new cartItem(name, quantity));
    }
}

function clearCart(){
    cart = [];
}

function changeQuantity(name, change){
    const item = cart.find(function(item){
        return item.name == name;
    });

    item.quantity += change;

    if (item.quantity <= 0) {
        cart.splice(cart.indexOf(item), 1);
    }
}


let cart = [];
const cart_key = "cart";

function cartItem(INname, INquantity){
    this.name = INname;
    this.quantity = INquantity;
}

function getCart(){
    return JSON.parse(localStorage.getItem(cart_key)) ?? [];
}

function saveCart(){
    localStorage.setItem(cart_key, JSON.stringify(cart));
}

function addToCart(name, quantity){
    cartProduct = new cartItem(name, quantity);
    cart.push(cartProduct);
}


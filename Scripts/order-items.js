function cartItemTemplate(cartItem, data){
    return `
    <div class="order-item">
        <picture>
            <source srcset="../Images/${data.images}.webp" type="image/webp">
            <img src="../Images/${data.images}.png" alt="">
        </picture>
        <div class="order-item-data">
            <span class="order-item-name" title="${data.name}">${data.name}</span>
            <span class="order-item-price">€${data.price.toFixed(2)}</span>
            <div class="order-item-footer">
                <div class="order-item-quantity">
                    <button class="quantity-button" type="button" data-name="${data.name}" data-change="-1" aria-label="Decrease ${data.name} quantity">−</button>
                    <span>${cartItem.quantity}</span>
                    <button class="quantity-button" type="button" data-name="${data.name}" data-change="1" aria-label="Increase ${data.name} quantity">+</button>
                </div>
                <span class="order-item-total">€${(data.price * cartItem.quantity).toFixed(2)}</span>
            </div>
        </div>
    </div>
    `
}

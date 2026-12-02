let toast = document.createElement("div");
let toastRoot = document.querySelector("site-header").getAttribute("root") ?? "";
let toastTimer;

toast.id = "toast";
toast.setAttribute("role", "status");
document.body.appendChild(toast);


function openToast(){
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){
        toast.classList.remove("visible");
    }, 3000);
}


function checkTemplate(){
    return `
    <span class="toast-check">
        <img src="${toastRoot}Icons/check.svg" alt="" width="14">
    </span>
    `
}


function showToast(name, quantity, extras){
    const data = products.find(function(product){
        return product.name == name;
    });
    const details = quantity + " × €" + data.price.toFixed(2)
        + (extras ? " + " + extras + (extras == 1 ? " extra" : " extras") : "");

    toast.innerHTML = `
    <picture>
        <source srcset="${toastRoot}Images/${data.images}.webp" type="image/webp">
        <img src="${toastRoot}Images/${data.images}.png" alt="">
    </picture>
    <div>
        <span class="toast-label">Added to basket</span>
        <span class="toast-name">${data.name}</span>
        <span class="toast-details">${details}</span>
    </div>
    ${checkTemplate()}
    `;
    openToast();
}


function showNotice(label, title, details, isSuccess){
    toast.innerHTML = `
    <div>
        <span class="toast-label"></span>
        <span class="toast-name"></span>
        <span class="toast-details"></span>
    </div>
    ${isSuccess ? checkTemplate() : ""}
    `;
    toast.querySelector(".toast-label").textContent = label;
    toast.querySelector(".toast-name").textContent = title;
    toast.querySelector(".toast-details").textContent = details;
    openToast();
}

let toTopButton = document.getElementById("to-top");
let toTopShowAfter = 400;


function updateToTopButton(){
    toTopButton.classList.toggle("visible", window.scrollY > toTopShowAfter);
}

updateToTopButton();
window.addEventListener("scroll", updateToTopButton, { passive: true });

toTopButton.addEventListener("click", function(){
    let reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

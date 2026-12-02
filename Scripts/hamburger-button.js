let menuToggle = document.getElementById("menu-toggle");
let menuDropdown = document.getElementById("menu-dropdown");
let megaItems = document.querySelectorAll(".has-mega");
let hoverQuery = window.matchMedia("(min-width: 64em) and (hover: hover)");


function setMenuOpen(isOpen){
    menuDropdown.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    if (!isOpen){
        megaItems.forEach(function(item){
            setMegaOpen(item, false);
        });
    }
}


function setMegaOpen(item, isOpen){
    let toggle = item.querySelector(".mega-toggle");
    if (isOpen){
        megaItems.forEach(function(other){
            if (other != item){
                setMegaOpen(other, false);
            }
        });
    }
    item.querySelector(".mega-menu").classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen);
    toggle.setAttribute("aria-label", (isOpen ? "Hide " : "Show ") + toggle.dataset.label + " links");
}


menuToggle.addEventListener("click", function(event){
    event.stopPropagation();
    setMenuOpen(!menuDropdown.classList.contains("open"));
});

megaItems.forEach(function(item){
    let menu = item.querySelector(".mega-menu");

    item.querySelector(".mega-toggle").addEventListener("click", function(event){
        event.stopPropagation();
        setMegaOpen(item, hoverQuery.matches || !menu.classList.contains("open"));
    });

    item.addEventListener("mouseenter", function(){
        if (hoverQuery.matches){
            setMegaOpen(item, true);
        }
    });

    item.addEventListener("mouseleave", function(){
        if (hoverQuery.matches){
            setMegaOpen(item, false);
        }
    });

    item.addEventListener("focusout", function(event){
        if (hoverQuery.matches && !item.matches(":hover") && !item.contains(event.relatedTarget)){
            setMegaOpen(item, false);
        }
    });
});

menuDropdown.addEventListener("click", function(event){
    if (event.target.closest("a")){
        setMenuOpen(false);
    }
});

document.addEventListener("click", function(event){
    if (!menuDropdown.contains(event.target)){
        setMenuOpen(false);
    }
    megaItems.forEach(function(item){
        if (!item.contains(event.target)){
            setMegaOpen(item, false);
        }
    });
});

document.addEventListener("keydown", function(event){
    if (event.key == "Escape"){
        setMenuOpen(false);
    }
});

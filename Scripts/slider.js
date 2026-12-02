let offerWrapper = document.getElementById("offers-wrapper");
let offerScroller = document.getElementById("offers-scroller");
let offerSlides = offerWrapper.querySelectorAll(".slide");
let quickFlickMinDistance = 10;
let quickFlickMaxDuration = 350;

let startX;
let initialScrollLeft;
let dragStartTime;
let dragStartSlideIndex;
let isDown = false;


function updateSlideSidePadding(){
    if (offerSlides.length == 0) return;

    let sidePadding = Math.max(0, (offerWrapper.clientWidth - offerSlides[0].offsetWidth) / 2);
    offerScroller.style.paddingLeft = sidePadding + "px";
    offerScroller.style.paddingRight = sidePadding + "px";
}


function getClosestSlideIndex(){
    if (offerSlides.length == 0) return;

    let wrapperRect = offerWrapper.getBoundingClientRect();
    let wrapperCenter = wrapperRect.left + offerWrapper.clientLeft + offerWrapper.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;

    offerSlides.forEach(function(slide, index){
        let slideRect = slide.getBoundingClientRect();
        let slideCenter = slideRect.left + slideRect.width / 2;
        let distance = Math.abs(slideCenter - wrapperCenter);

        if (distance < closestDistance){
            closestIndex = index;
            closestDistance = distance;
        }
    });

    return closestIndex;
}


function snapToClosestCard(slideIndex){
    if (offerSlides.length == 0) return;

    if (slideIndex == undefined){
        slideIndex = getClosestSlideIndex();
    }

    let wrapperRect = offerWrapper.getBoundingClientRect();
    let wrapperCenter = wrapperRect.left + offerWrapper.clientLeft + offerWrapper.clientWidth / 2;
    let slideRect = offerSlides[slideIndex].getBoundingClientRect();
    let slideCenter = slideRect.left + slideRect.width / 2;
    let centerCorrection = slideCenter - wrapperCenter;

    offerWrapper.scrollTo({
        left: offerWrapper.scrollLeft + centerCorrection,
        behavior: "smooth"
    });
}


updateSlideSidePadding();
window.addEventListener("resize", updateSlideSidePadding);

offerScroller.addEventListener("mousedown", function(event){
    isDown = true;
    startX = event.pageX;
    initialScrollLeft = offerWrapper.scrollLeft;
    dragStartTime = performance.now();
    dragStartSlideIndex = getClosestSlideIndex();
});

window.addEventListener("mouseup", function(event){
    if (!isDown) return;

    isDown = false;
    if (offerSlides.length == 0) return;

    let dragDistance = startX - event.pageX;
    let dragDuration = performance.now() - dragStartTime;
    let targetIndex;

    if (Math.abs(dragDistance) >= quickFlickMinDistance && dragDuration <= quickFlickMaxDuration){
        targetIndex = Math.max(0, Math.min(offerSlides.length - 1, dragStartSlideIndex + Math.sign(dragDistance)));
    }

    snapToClosestCard(targetIndex);
});

window.addEventListener("mousemove", function(event){
    if (!isDown) return;

    event.preventDefault();
    offerWrapper.scrollLeft = initialScrollLeft + startX - event.pageX;
});

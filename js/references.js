document.addEventListener("DOMContentLoaded", () => {

let currentIndex = 0;
let images = [];

const lightbox = document.getElementById("lightbox");
const img = document.getElementById("lightbox-img");
const caption = document.getElementById("lightbox-caption");
const loupe = document.getElementById("loupe");

let isLoupeActive = false;

function openLightbox(clickedImg) {
    images = Array.from(document.querySelectorAll("figure img"));
    currentIndex = images.indexOf(clickedImg);
    showImage();
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function showImage() {
    const imgData = images[currentIndex];
    img.src = imgData.src;
    caption.innerText = imgData.alt || "";
    isLoupeActive = false;
    loupe.style.display = "none";
}

function closeLightbox() {
    lightbox.style.display = "none";
    document.body.style.overflow = "auto";
    loupe.style.display = "none";
    isLoupeActive = false;
}

function nextImage(event) {
    event.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}

function prevImage(event) {
    event.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}

// toetsenbord
document.addEventListener("keydown", (e) => {
    if (lightbox.style.display === "flex") {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextImage(e);
        if (e.key === "ArrowLeft") prevImage(e);
    }
});

// =================
// LOUPE
// =================

function moveLoupe(e) {
    if (!isLoupeActive) return;

    const rect = img.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const zoom = 2;

    loupe.style.left = `${e.clientX - loupe.offsetWidth / 2}px`;
    loupe.style.top = `${e.clientY - loupe.offsetHeight / 2}px`;

    loupe.style.backgroundPosition =
        `-${x * zoom - loupe.offsetWidth / 2}px -${y * zoom - loupe.offsetHeight / 2}px`;
}

img.addEventListener("click", (e) => {
    e.stopPropagation();
    isLoupeActive = !isLoupeActive;

    if (isLoupeActive) {
        loupe.style.display = "block";
        loupe.style.backgroundImage = `url('${img.src}')`;
        loupe.style.backgroundSize = `${img.width * 2}px ${img.height * 2}px`;
    } else {
        loupe.style.display = "none";
    }
});

img.addEventListener("mousemove", moveLoupe);
img.addEventListener("mouseleave", () => {
    loupe.style.display = "none";
    isLoupeActive = false;
});

// klik op achtergrond sluit
lightbox.addEventListener("click", closeLightbox);

// maak functies globaal voor inline onclick
window.openLightbox = openLightbox;
window.nextImage = nextImage;
window.prevImage = prevImage;
window.closeLightbox = closeLightbox;

});

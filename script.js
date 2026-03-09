let currentIndex = 0;
const images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

images.forEach((img, index) => {
    img.onclick = () => {
        currentIndex = index;
        openLightbox(img.src);
    };
});

function openLightbox(src) {
    lightbox.style.display = "flex";
    lightboxImg.src = src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex >= images.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = images.length - 1;
    lightboxImg.src = images[currentIndex].src;
}

function filterSelection(c) {
    const items = document.querySelectorAll('.gallery-item');
    if (c === 'all') c = '';
    items.forEach(item => {
        if (item.className.indexOf(c) > -1) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}
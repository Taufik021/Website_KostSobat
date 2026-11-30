
/* =================================
   SLIDER FASILITAS
================================= */

const facilitySlider = document.getElementById("facilitySlider");

let facilityStartX = 0;
let facilityStartScroll = 0;
let facilityDragging = false;

facilitySlider.addEventListener("pointerdown", (e) => {
    facilityDragging = true;
    facilityStartX = e.clientX;
    facilityStartScroll = facilitySlider.scrollLeft;
});

facilitySlider.addEventListener("pointermove", (e) => {
    if (!facilityDragging) return;

    const distance = e.clientX - facilityStartX;

    facilitySlider.scrollLeft =
        facilityStartScroll - distance;
});

["pointerup", "pointercancel", "pointerleave"].forEach(event => {
    facilitySlider.addEventListener(event, () => {
        facilityDragging = false;
    });
});


/* =================================
   DATA LORONG BERDASARKAN LANTAI
================================= */

const floors = [
    {
        title: "Lantai 1 - Kamar 1, 2, 3",
        images: [
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400"
        ]
    },

    {
        title: "Lantai 2 - Kamar 4, 5",
        images: [
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1400",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400"
        ]
    },

    {
        title: "Lantai 2 - Kamar 6, 7",
        images: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1400",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400"
        ]
    },

    {
        title: "Lantai 2 - Kamar 8, 9, 10, 11, 12",
        images: [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400"
        ]
    },

    {
        title: "Lantai 3 - Kamar 13",
        images: [
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1400",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1400",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400"
        ]
    }
];


/* =================================
   PENGATURAN SLIDER LORONG
================================= */

const corridorTrack =
    document.getElementById("corridorTrack");

const floorTitle =
    document.getElementById("floorTitle");

const slideNumber =
    document.getElementById("slideNumber");

const floorButtons =
    document.querySelectorAll(".floor-menu button");

let currentFloor = 0;
let currentSlide = 0;


// Menampilkan foto berdasarkan lantai
function showFloor(index) {

    currentFloor = index;
    currentSlide = 0;

    const floor = floors[index];

    floorTitle.textContent = floor.title;

    corridorTrack.innerHTML = "";

    floor.images.forEach((image, i) => {

        const slide = document.createElement("div");

        slide.className = "corridor-slide";

        const img = document.createElement("img");

        img.src = image;
        img.alt = `Foto lorong ${floor.title}, foto ${i + 1}`;

        slide.appendChild(img);

        corridorTrack.appendChild(slide);

    });

    floorButtons.forEach((button, i) => {
        button.classList.toggle("active", i === index);
    });

    updateSlide();
}


// Mengatur posisi foto
function updateSlide() {

    const total = floors[currentFloor].images.length;

    corridorTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    slideNumber.textContent =
        `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}


// Geser foto berikutnya
function nextSlide() {

    const total = floors[currentFloor].images.length;

    currentSlide++;

    if (currentSlide >= total) {
        currentSlide = 0;
    }

    updateSlide();
}


// Geser foto sebelumnya
function prevSlide() {

    const total = floors[currentFloor].images.length;

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = total - 1;
    }

    updateSlide();
}


/* =================================
   TOMBOL LANTAI
================================= */

floorButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        showFloor(index);

    });

});


/* =================================
   TOMBOL KANAN DAN KIRI
================================= */

document.getElementById("nextBtn")
    .addEventListener("click", nextSlide);

document.getElementById("prevBtn")
    .addEventListener("click", prevSlide);


/* =================================
   SWIPE LAYAR SENTUH LORONG
================================= */

const corridorSlider =
    document.getElementById("corridorSlider");

let touchStartX = 0;
let touchStartY = 0;

corridorSlider.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;

}, { passive: true });


corridorSlider.addEventListener("touchend", (e) => {

    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;

    const distanceX = touchEndX - touchStartX;
    const distanceY = touchEndY - touchStartY;

    // Hanya memproses gerakan horizontal
    if (Math.abs(distanceX) > 50 &&
        Math.abs(distanceX) > Math.abs(distanceY)) {

        if (distanceX < 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }

}, { passive: true });


/* =================================
   DRAG MOUSE LORONG
================================= */

let mouseStartX = 0;
let mouseDown = false;

corridorSlider.addEventListener("mousedown", (e) => {

    mouseDown = true;
    mouseStartX = e.clientX;

});

window.addEventListener("mouseup", (e) => {

    if (!mouseDown) return;

    const distance = e.clientX - mouseStartX;

    if (Math.abs(distance) > 50) {

        if (distance < 0) {
            nextSlide();
        } else {
            prevSlide();
        }

    }

    mouseDown = false;

});


/* =================================
   TAMPILKAN LANTAI PERTAMA
================================= */

showFloor(0);


/* =================================
   KONTROL RUMAH 3D
================================= */

const houseScene = document.getElementById("houseScene");
const house3D = document.getElementById("house3D");

let rotationY = 24;
let rotationX = -8;

let startX = 0;
let startY = 0;

let dragging = false;

function updateHouseRotation() {

    house3D.style.transform =
        `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

}

// Mulai menggeser
houseScene.addEventListener("pointerdown", function(e) {

    dragging = true;

    startX = e.clientX;
    startY = e.clientY;

    houseScene.classList.add("dragging");

    houseScene.setPointerCapture(e.pointerId);

});

// Ketika jari atau mouse digeser
houseScene.addEventListener("pointermove", function(e) {

    if (!dragging) return;

    const moveX = e.clientX - startX;
    const moveY = e.clientY - startY;

    rotationY += moveX * 0.7;
    rotationX -= moveY * 0.5;

    rotationX = Math.max(-45, Math.min(45, rotationX));

    startX = e.clientX;
    startY = e.clientY;

    updateHouseRotation();

});

// Berhenti menggeser
function stopDragging() {

    dragging = false;

    houseScene.classList.remove("dragging");

}

houseScene.addEventListener("pointerup", stopDragging);

houseScene.addEventListener("pointercancel", stopDragging);

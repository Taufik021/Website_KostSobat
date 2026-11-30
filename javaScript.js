
/* =================================
   SLIDER FASILITAS
================================= */

const facilitySlider = document.getElementById("facilitySlider");
const facilityCards = Array.from(facilitySlider.children);
const reduceFacilityMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let facilityRotation = 0;
let facilityPointerX = 0;
let facilityDragging = false;
let facilityPaused = false;
let facilityPausedBeforePress = false;
let facilityDidDrag = false;
let facilityLastFrame = 0;

function renderFacilityRing() {
    const count = facilityCards.length;
    const compact = window.innerWidth <= 768;
    const availableWidth = facilitySlider.clientWidth;
    const cardWidth = compact ? Math.min(window.innerWidth * 0.52, 210) : 220;
    const radius = compact
        ? Math.min(185, window.innerWidth * 0.46)
        : Math.min(310, Math.max(130, availableWidth * 0.33));

    facilityCards.forEach((card, index) => {
        const angle = (360 / count) * index + facilityRotation;
        const normalized = ((angle % 360) + 360) % 360;
        const distanceFromFront = Math.min(normalized, 360 - normalized);
        card.style.width = `${cardWidth}px`;
        card.style.setProperty("--ring-radius", `${radius}px`);
        card.style.setProperty("--ring-angle", `${angle}deg`);
        card.classList.toggle("is-centered", distanceFromFront < 26);
        card.classList.toggle("is-near", distanceFromFront >= 26 && distanceFromFront < 78);
        card.classList.toggle("is-far", distanceFromFront >= 78);
        card.setAttribute("aria-current", distanceFromFront < 26 ? "true" : "false");
    });
}

function animateFacilityRing(timestamp) {
    if (!facilityLastFrame) facilityLastFrame = timestamp;
    const elapsed = Math.min(timestamp - facilityLastFrame, 40);
    facilityLastFrame = timestamp;

    if (!facilityDragging && !facilityPaused && !reduceFacilityMotion) {
        facilityRotation -= elapsed * 0.007;
        renderFacilityRing();
    }
    requestAnimationFrame(animateFacilityRing);
}

facilitySlider.addEventListener("pointerdown", event => {
    facilityDragging = true;
    facilityDidDrag = false;
    facilityPausedBeforePress = facilityPaused;
    facilityPaused = true;
    facilityPointerX = event.clientX;
    facilitySlider.classList.add("is-dragging");
    facilitySlider.setPointerCapture(event.pointerId);
});

facilitySlider.addEventListener("pointermove", event => {
    if (!facilityDragging) return;
    const distance = event.clientX - facilityPointerX;
    if (Math.abs(event.clientX - facilityPointerX) > 3) facilityDidDrag = true;
    facilityRotation += distance * 0.16;
    facilityPointerX = event.clientX;
    renderFacilityRing();
});

function releaseFacilityRing() {
    facilityDragging = false;
    facilitySlider.classList.remove("is-dragging");
}

facilitySlider.addEventListener("click", () => {
    if (facilityDidDrag) {
        facilityDidDrag = false;
        return;
    }
    facilityPaused = !facilityPausedBeforePress;
    facilitySlider.classList.toggle("is-paused", facilityPaused);
});

facilitySlider.addEventListener("pointerup", releaseFacilityRing);
facilitySlider.addEventListener("pointercancel", releaseFacilityRing);
facilitySlider.addEventListener("lostpointercapture", releaseFacilityRing);
window.addEventListener("resize", renderFacilityRing);

renderFacilityRing();
if (!reduceFacilityMotion) requestAnimationFrame(animateFacilityRing);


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


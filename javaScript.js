
/* =================================
   SLIDER FASILITAS
================================= */

const facilitySlider = document.getElementById("facilitySlider");
const facilityCards = facilitySlider ? Array.from(facilitySlider.children) : [];
const reduceFacilityMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let facilityRotation = 0;
let facilityPointerX = 0;
let facilityDragging = false;
let facilityPaused = false;
let facilityPausedBeforePress = false;
let facilityDidDrag = false;
let facilityLastFrame = 0;

function renderFacilityRing() {
    if (!facilitySlider || facilityCards.length === 0) return;
    const count = facilityCards.length;
    const compact = window.innerWidth <= 768;
    const availableWidth = facilitySlider.clientWidth;
    const cardWidth = compact ? Math.min(window.innerWidth * 0.48, 195) : 205;
    const minSpacingRadius = (cardWidth + 24) / (2 * Math.sin(Math.PI / count));
    const radius = compact
        ? Math.min(205, Math.max(150, window.innerWidth * 0.48))
        : Math.min(Math.max(310, minSpacingRadius), Math.max(140, availableWidth * 0.38));
    const centerThreshold = 180 / count;

    facilityCards.forEach((card, index) => {
        const angle = (360 / count) * index + facilityRotation;
        const normalized = ((angle % 360) + 360) % 360;
        const distanceFromFront = Math.min(normalized, 360 - normalized);
        card.style.width = `${cardWidth}px`;
        card.style.setProperty("--ring-radius", `${radius}px`);
        card.style.setProperty("--ring-angle", `${angle}deg`);
        card.classList.toggle("is-centered", distanceFromFront < centerThreshold);
        card.classList.toggle("is-near", distanceFromFront >= centerThreshold && distanceFromFront < 78);
        card.classList.toggle("is-far", distanceFromFront >= 78);
        card.setAttribute("aria-current", distanceFromFront < centerThreshold ? "true" : "false");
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

if (facilitySlider && facilityCards.length > 0) {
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
        if (Math.abs(distance) > 3) facilityDidDrag = true;
        facilityRotation += distance * 0.16;
        facilityPointerX = event.clientX;
        renderFacilityRing();
    });

    function releaseFacilityRing(shouldToggle) {
        if (!facilityDragging) return;
        facilityDragging = false;
        facilitySlider.classList.remove("is-dragging");
        if (facilityDidDrag) {
            facilityPaused = facilityPausedBeforePress;
        } else if (shouldToggle) {
            facilityPaused = !facilityPausedBeforePress;
        }
        facilitySlider.classList.toggle("is-paused", facilityPaused);
        facilityDidDrag = false;
    }

    facilitySlider.addEventListener("pointerup", () => releaseFacilityRing(true));
    facilitySlider.addEventListener("pointercancel", () => releaseFacilityRing(false));
    facilitySlider.addEventListener("lostpointercapture", () => releaseFacilityRing(false));
    window.addEventListener("resize", renderFacilityRing);

    renderFacilityRing();
    if (!reduceFacilityMotion) requestAnimationFrame(animateFacilityRing);
}


/* =================================
   KONTROL PUTAR FOTO HALAMAN UTAMA
================================= */

const heroMedia = document.getElementById("heroMedia");
const heroPhoto = document.getElementById("heroPhoto");

if (heroMedia && heroPhoto) {
    let heroRotationY = 0;
    let heroRotationX = 0;
    let heroStartX = 0;
    let heroStartY = 0;
    let heroDragging = false;

    function updateHeroPhotoRotation() {
        heroPhoto.style.transform = `rotateX(${heroRotationX}deg) rotateY(${heroRotationY}deg)`;
    }

    heroMedia.addEventListener("pointerdown", event => {
        heroDragging = true;
        heroStartX = event.clientX;
        heroStartY = event.clientY;
        heroMedia.classList.add("is-dragging");
        heroMedia.setPointerCapture(event.pointerId);
    });

    heroMedia.addEventListener("pointermove", event => {
        if (!heroDragging) return;
        const moveX = event.clientX - heroStartX;
        const moveY = event.clientY - heroStartY;

        heroRotationY = Math.max(-24, Math.min(24, heroRotationY + moveX * 0.35));
        heroRotationX = Math.max(-12, Math.min(12, heroRotationX - moveY * 0.25));

        heroStartX = event.clientX;
        heroStartY = event.clientY;
        updateHeroPhotoRotation();
    });

    function stopHeroDragging() {
        if (!heroDragging) return;
        heroDragging = false;
        heroMedia.classList.remove("is-dragging");
    }

    heroMedia.addEventListener("pointerup", stopHeroDragging);
    heroMedia.addEventListener("pointercancel", stopHeroDragging);
    heroMedia.addEventListener("lostpointercapture", stopHeroDragging);
}


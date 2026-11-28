// Set Current Year in Footer
const yearEl = document.getElementById('current-year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// ==================== MOBILE NAVIGATION TOGGLE ====================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        menuIconOpen.classList.toggle('hidden', !isHidden);
        menuIconClose.classList.toggle('hidden', isHidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
        });
    });
}

// ==================== LIGHTBOX MODAL LOGIC ====================
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, caption) {
    if (!lightboxModal) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || 'Foto Kost Griya Landungsari';
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}
if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

// ==================== 1. DATA FASILITAS KOST (3 FASILITAS) ====================
const fasilitasKostData = [
    {
        title: "Parkir",
        desc: "Area parkir kendaraan roda dua dan roda empat yang tertata rapi, luas, dan aman untuk penghuni kost.",
        tag: "Aman & Luas",
        image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h8m-8 4h5a3 3 0 000-6H8v14"/></svg>`
    },
    {
        title: "Dapur Bersama",
        desc: "Area memasak higienis dan fungsional yang dapat digunakan bersama sesama penghuni kost.",
        tag: "Bersih & Praktis",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
    },
    {
        title: "Kamar Mandi Luar",
        desc: "Kamar mandi yang berada di luar kamar dengan kebersihan terjaga rutin, shower, dan air lancar.",
        tag: "Terawat & Bersih",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`
    }
];

// ==================== 2. DATA FASILITAS DALAM KAMAR (3 PERLENGKAPAN) ====================
const fasilitasKamarData = [
    {
        title: "Lemari Pakaian",
        desc: "Lemari fungsional untuk menyimpan pakaian dan perlengkapan pribadi dengan rapi dan aman.",
        tag: "Kapasitas Rapi",
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM12 4v16m-3-8h.01m6 0h.01"/></svg>`
    },
    {
        title: "Kasur dan Bantal",
        desc: "Kasur berkualitas empuk beserta bantal nyaman untuk kualitas istirahat dan tidur yang optimal.",
        tag: "Empuk & Nyaman",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M3 14h18m-9-4v8m-8 2h16a2 2 0 002-2V8a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`
    },
    {
        title: "Meja",
        desc: "Meja belajar dan kerja ergonomis untuk mendukung fokus belajar, kuliah, dan pekerjaan harian.",
        tag: "Fungsional",
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 10h16M6 10v10m12-10v10"/></svg>`
    }
];

// ==================== 3. DATA GALERI KOST (5 FOTO UTAMA) ====================
const galeriKostData = [
    {
        title: "Tampak Depan Bangunan",
        desc: "Fasad depan kost 3 lantai dengan konsep modern, asri, dan pintu gerbang aman.",
        tag: "Depan Bangunan",
        image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`
    },
    {
        title: "Tampilan Kamar Kost",
        desc: "Kamar tidur rapi dan bersih dengan sirkulasi udara baik serta pencahayaan alami.",
        tag: "Kamar Kost",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M3 14h18m-9-4v8m-8 2h16a2 2 0 002-2V8a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`
    },
    {
        title: "Area Parkir Kendaraan",
        desc: "Area parkir luas yang aman dan terlindung untuk kendaraan seluruh penghuni.",
        tag: "Parkir",
        image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1000&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h8m-8 4h5a3 3 0 000-6H8v14"/></svg>`
    },
    {
        title: "Dapur Bersama",
        desc: "Fasilitas dapur bersama yang higienis untuk keperluan memasak harian penghuni.",
        tag: "Dapur Bersama",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
    },
    {
        title: "Kamar Mandi Luar",
        desc: "Kamar mandi luar yang selalu terawat bersih dengan shower dan pasokan air bersih.",
        tag: "Kamar Mandi",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=85",
        icon: `<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`
    }
];

// ==================== 4. REUSABLE 3D FLOATING CAROUSEL ENGINE ====================
class FloatingCarousel3D {
    constructor({ viewportId, stageId, dotsId, prevBtnId, nextBtnId, items, isGallery }) {
        this.viewport = document.getElementById(viewportId);
        this.stage = document.getElementById(stageId);
        this.dotsContainer = document.getElementById(dotsId);
        this.prevBtn = document.getElementById(prevBtnId);
        this.nextBtn = document.getElementById(nextBtnId);
        this.items = items;
        this.isGallery = isGallery || false;
        this.currentIndex = 0;
        this.cardElements = [];
        this.dotElements = [];

        this._onResize = () => this.updateCards();
        this._onMouseMove = (e) => {
            if (this._isDragging) this._currentX = e.clientX;
        };
        this._onMouseUp = () => this._endDrag();

        if (!this.viewport || !this.stage || !this.items || this.items.length === 0) return;

        this.init();
    }

    destroy() {
        window.removeEventListener('resize', this._onResize);
        window.removeEventListener('mousemove', this._onMouseMove);
        window.removeEventListener('mouseup', this._onMouseUp);
    }

    init() {
        this.stage.innerHTML = '';
        if (this.dotsContainer) this.dotsContainer.innerHTML = '';

        this.items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'carousel-3d-item';
            card.dataset.index = index;

            card.innerHTML = `
                <div class="card-3d-inner p-3.5 sm:p-4 group">
                    <div class="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                        <img src="${item.image}" alt="${item.title}" loading="lazy"
                            class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700">
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/10"></div>

                        <div class="absolute top-3 left-3 glass-badge px-3 py-1 rounded-full text-[11px] font-bold text-blue-700 flex items-center gap-1.5 shadow-md">
                            <span class="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                            <span>${item.tag}</span>
                        </div>

                        ${this.isGallery ? `
                        <div class="absolute bottom-3 right-3 glass-badge px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-800 flex items-center gap-1 shadow">
                            <span>🔍 Klik Zoom</span>
                        </div>` : ''}
                    </div>

                    <div class="pt-4 pb-2 px-1">
                        <div class="flex items-center gap-2.5 mb-2">
                            <div class="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                                ${item.icon}
                            </div>
                            <h3 class="font-display font-bold text-lg text-slate-900 tracking-tight leading-snug">
                                ${item.title}
                            </h3>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            ${item.desc}
                        </p>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => {
                if (this.currentIndex !== index) {
                    this.goTo(index);
                } else if (this.isGallery) {
                    openLightbox(item.image, item.title + ' — ' + item.desc);
                }
            });

            const innerCard = card.querySelector('.card-3d-inner');
            card.addEventListener('mousemove', (e) => {
                if (!card.classList.contains('is-active')) return;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                const rotY = (x / (rect.width / 2)) * 14;
                const rotX = -(y / (rect.height / 2)) * 14;
                innerCard.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                innerCard.style.transform = '';
            });

            this.stage.appendChild(card);
            this.cardElements.push(card);

            if (this.dotsContainer) {
                const dot = document.createElement('button');
                dot.setAttribute('aria-label', `Pindah ke slide ${index + 1}`);
                dot.className = index === 0
                    ? 'w-7 h-2.5 rounded-full bg-blue-600 transition-all duration-300'
                    : 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-blue-400 transition-all duration-300';
                dot.addEventListener('click', () => this.goTo(index));
                this.dotsContainer.appendChild(dot);
                this.dotElements.push(dot);
            }
        });

        if (this.prevBtn) {
            this.prevBtn.onclick = () => this.prev();
        }
        if (this.nextBtn) {
            this.nextBtn.onclick = () => this.next();
        }

        this.setupDragEvents();

        this.viewport.setAttribute('tabindex', '0');
        this.viewport.onkeydown = (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.prev();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                this.next();
            }
        };

        this.updateCards();
        window.addEventListener('resize', this._onResize);
    }

    _endDrag() {
        if (!this._isDragging) return;
        this._isDragging = false;
        const diff = this._currentX - this._startX;
        if (diff > 45) {
            this.prev();
        } else if (diff < -45) {
            this.next();
        }
    }

    setupDragEvents() {
        this._startX = 0;
        this._currentX = 0;
        this._isDragging = false;

        this.viewport.addEventListener('touchstart', (e) => {
            this._startX = e.touches[0].clientX;
            this._currentX = e.touches[0].clientX;
            this._isDragging = true;
        }, { passive: true });

        this.viewport.addEventListener('touchmove', (e) => {
            if (this._isDragging) this._currentX = e.touches[0].clientX;
        }, { passive: true });

        this.viewport.addEventListener('touchend', () => this._endDrag());

        this.viewport.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                this._startX = e.clientX;
                this._currentX = e.clientX;
                this._isDragging = true;
            }
        });

        window.addEventListener('mousemove', this._onMouseMove);
        window.addEventListener('mouseup', this._onMouseUp);
    }

    goTo(index) {
        const total = this.items.length;
        this.currentIndex = ((index % total) + total) % total;
        this.updateCards();
    }

    next() {
        this.goTo(this.currentIndex + 1);
    }

    prev() {
        this.goTo(this.currentIndex - 1);
    }

    updateCards() {
        const total = this.items.length;
        const isMobile = window.innerWidth < 640;
        const xSpacing = isMobile ? 180 : (window.innerWidth < 1024 ? 250 : 310);

        this.cardElements.forEach((card, index) => {
            let offset = index - this.currentIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);

            if (absOffset === 0) {
                card.style.transform = `translate(-50%, -50%) translate3d(0px, 0px, 0px) rotateY(0deg) scale(1.02)`;
                card.style.zIndex = 30;
                card.style.opacity = 1;
                card.style.filter = 'none';
                card.style.pointerEvents = 'auto';
                card.classList.add('is-active');
            } else if (absOffset === 1) {
                const translateX = offset * xSpacing;
                const rotateY = offset * -28;
                card.style.transform = `translate(-50%, -50%) translate3d(${translateX}px, 0px, -140px) rotateY(${rotateY}deg) scale(0.88)`;
                card.style.zIndex = 20;
                card.style.opacity = 0.8;
                card.style.filter = 'brightness(0.92)';
                card.style.pointerEvents = 'auto';
                card.classList.remove('is-active');
            } else {
                const sign = Math.sign(offset) || 1;
                const translateX = sign * (xSpacing * 1.55);
                const rotateY = sign * -45;
                card.style.transform = `translate(-50%, -50%) translate3d(${translateX}px, 0px, -280px) rotateY(${rotateY}deg) scale(0.72)`;
                card.style.zIndex = 10;
                card.style.opacity = 0;
                card.style.filter = 'brightness(0.8)';
                card.style.pointerEvents = 'none';
                card.classList.remove('is-active');
            }
        });

        if (this.dotElements) {
            this.dotElements.forEach((dot, idx) => {
                if (idx === this.currentIndex) {
                    dot.className = 'w-7 h-2.5 rounded-full bg-blue-600 transition-all duration-300';
                } else {
                    dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-blue-400 transition-all duration-300';
                }
            });
        }
    }
}

// ==================== GABUNGAN FASILITAS KOST & FASILITAS DALAM KAMAR ====================
const fasilitasMeta = {
    kost: {
        badge: 'Fasilitas Bersama',
        title: 'Fasilitas Kost',
        desc: 'Geser kartu foto 3D ke kanan dan kiri untuk melihat fasilitas bersama yang tersedia bagi seluruh penghuni kost.',
        items: fasilitasKostData
    },
    kamar: {
        badge: 'Perlengkapan Kamar',
        title: 'Fasilitas Dalam Kamar',
        desc: 'Kamar sudah dilengkapi perlengkapan utama siap huni agar kamu dapat beristirahat dan belajar dengan nyaman sejak hari pertama.',
        items: fasilitasKamarData
    }
};

let fasilitasCarousel = new FloatingCarousel3D({
    viewportId: 'fasilitas-carousel-viewport',
    stageId: 'fasilitas-carousel-stage',
    dotsId: 'fasilitas-dots',
    prevBtnId: 'fasilitas-prev',
    nextBtnId: 'fasilitas-next',
    items: fasilitasKostData
});

function switchFasilitasTab(type) {
    const meta = fasilitasMeta[type];
    if (!meta) return;

    document.getElementById('fasilitas-badge').textContent = meta.badge;
    document.getElementById('fasilitas-title').textContent = meta.title;
    document.getElementById('fasilitas-desc').textContent = meta.desc;

    const btnKost = document.getElementById('tab-fasilitas-kost');
    const btnKamar = document.getElementById('tab-fasilitas-kamar');
    const activeCls = ['bg-blue-600', 'text-white', 'shadow-md', 'shadow-blue-600/25'];
    const inactiveCls = ['text-slate-600', 'hover:text-blue-600', 'hover:bg-blue-50/60'];

    if (type === 'kost') {
        btnKost.classList.add(...activeCls);
        btnKost.classList.remove(...inactiveCls);
        btnKamar.classList.remove(...activeCls);
        btnKamar.classList.add(...inactiveCls);
    } else {
        btnKamar.classList.add(...activeCls);
        btnKamar.classList.remove(...inactiveCls);
        btnKost.classList.remove(...activeCls);
        btnKost.classList.add(...inactiveCls);
    }

    if (fasilitasCarousel) {
        fasilitasCarousel.destroy();
    }

    fasilitasCarousel = new FloatingCarousel3D({
        viewportId: 'fasilitas-carousel-viewport',
        stageId: 'fasilitas-carousel-stage',
        dotsId: 'fasilitas-dots',
        prevBtnId: 'fasilitas-prev',
        nextBtnId: 'fasilitas-next',
        items: meta.items
    });
}

// Initialize 3D Floating Carousel for Galeri Kost (Zoomable)
const galeriCarousel = new FloatingCarousel3D({
    viewportId: 'galeri-carousel-viewport',
    stageId: 'galeri-carousel-stage',
    dotsId: 'galeri-dots',
    prevBtnId: 'galeri-prev',
    nextBtnId: 'galeri-next',
    items: galeriKostData,
    isGallery: true
});

// ==================== 5. THREE.JS INTERACTIVE 3D KOST BUILDING ====================
function initHero3DBuilding() {
    const container = document.getElementById('hero-3d-container');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(8.5, 6.2, 9.5);
    camera.lookAt(0, 1.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
    dirLight.position.set(12, 18, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 40;
    dirLight.shadow.bias = -0.0005;
    const d = 7;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    scene.add(dirLight);

    const blueLight = new THREE.DirectionalLight(0x3b82f6, 0.4);
    blueLight.position.set(-10, 8, -6);
    scene.add(blueLight);

    const buildingGroup = new THREE.Group();
    scene.add(buildingGroup);

    const whiteWallMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
    const darkAccentMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const blueAccentMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 });
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.75,
        roughness: 0.1,
        metalness: 0.8
    });
    const warmRoomMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.4 });
    const lawnMat = new THREE.MeshStandardMaterial({ color: 0x86efac, roughness: 0.6 });
    const pavementMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 });
    const treeGreenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.4 });

    const lawnMesh = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.25, 5.6), lawnMat);
    lawnMesh.position.y = -0.125;
    lawnMesh.receiveShadow = true;
    buildingGroup.add(lawnMesh);

    const pavementMesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.26, 2.2), pavementMat);
    pavementMesh.position.set(0, -0.12, 1.7);
    pavementMesh.receiveShadow = true;
    buildingGroup.add(pavementMesh);

    const mainBuildingMesh = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.4, 3.2), whiteWallMat);
    mainBuildingMesh.position.y = 2.2;
    mainBuildingMesh.castShadow = true;
    mainBuildingMesh.receiveShadow = true;
    buildingGroup.add(mainBuildingMesh);

    const roofBorderMesh = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.25, 3.35), darkAccentMat);
    roofBorderMesh.position.y = 4.45;
    roofBorderMesh.castShadow = true;
    buildingGroup.add(roofBorderMesh);

    const blueStripe = new THREE.Mesh(new THREE.BoxGeometry(4.24, 0.18, 3.24), blueAccentMat);
    blueStripe.position.y = 2.95;
    buildingGroup.add(blueStripe);

    const entranceDoor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.08), darkAccentMat);
    entranceDoor.position.set(0, 0.75, 1.62);
    buildingGroup.add(entranceDoor);

    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.1, 0.1), glassMat);
    doorGlass.position.set(0.15, 0.8, 1.62);
    buildingGroup.add(doorGlass);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.9), blueAccentMat);
    canopy.position.set(0, 1.55, 2.0);
    canopy.castShadow = true;
    buildingGroup.add(canopy);

    const createBalcony = (yPos) => {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 0.65), darkAccentMat);
        slab.position.set(0, yPos, 1.9);
        slab.castShadow = true;
        buildingGroup.add(slab);

        const railing = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.5, 0.04), glassMat);
        railing.position.set(0, yPos + 0.3, 2.2);
        buildingGroup.add(railing);
    };

    createBalcony(1.6);
    createBalcony(3.05);

    const createWindow = (x, y) => {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.08), darkAccentMat);
        frame.position.set(x, y, 1.61);
        buildingGroup.add(frame);

        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.88, 0.09), glassMat);
        pane.position.set(x, y, 1.61);
        buildingGroup.add(pane);

        const warmLight = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.09), warmRoomMat);
        warmLight.position.set(x, y, 1.6);
        buildingGroup.add(warmLight);
    };

    createWindow(-1.25, 0.85);
    createWindow(1.25, 0.85);

    createWindow(-1.15, 2.3);
    createWindow(0, 2.3);
    createWindow(1.15, 2.3);

    createWindow(-1.15, 3.7);
    createWindow(0, 3.7);
    createWindow(1.15, 3.7);

    const addTree = (x, z) => {
        const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.1, 0.45, 8),
            new THREE.MeshStandardMaterial({ color: 0x78350f })
        );
        trunk.position.set(x, 0.22, z);
        trunk.castShadow = true;
        buildingGroup.add(trunk);

        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), treeGreenMat);
        crown.position.set(x, 0.68, z);
        crown.castShadow = true;
        buildingGroup.add(crown);
    };

    addTree(-2.5, 1.9);
    addTree(2.5, 1.9);
    addTree(-2.6, -1.5);
    addTree(2.6, -1.5);

    const addBush = (x, z, scale = 1) => {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.22 * scale, 8, 8), treeGreenMat);
        bush.position.set(x, 0.15 * scale, z);
        bush.castShadow = true;
        buildingGroup.add(bush);
    };
    addBush(-1.2, 1.8, 1.1);
    addBush(1.2, 1.8, 0.9);
    addBush(1.9, 1.8, 1.2);

    buildingGroup.position.set(0, 0, 0);

    let isUserInteracting = false;
    let prevPointerX = 0;
    let targetRotationY = -0.55;
    let currentRotationY = -0.55;
    let targetRotationX = 0.05;
    let currentRotationX = 0.05;

    const onPointerDown = (clientX) => {
        isUserInteracting = true;
        prevPointerX = clientX;
    };

    const onPointerMove = (clientX) => {
        if (!isUserInteracting) return;
        const deltaX = clientX - prevPointerX;
        targetRotationY += deltaX * 0.007;
        prevPointerX = clientX;
    };

    const onPointerUp = () => {
        isUserInteracting = false;
    };

    renderer.domElement.addEventListener('mousedown', (e) => onPointerDown(e.clientX));
    window.addEventListener('mousemove', (e) => onPointerMove(e.clientX));
    window.addEventListener('mouseup', onPointerUp);

    renderer.domElement.addEventListener('touchstart', (e) => onPointerDown(e.touches[0].clientX), { passive: true });
    window.addEventListener('touchmove', (e) => onPointerMove(e.touches[0].clientX), { passive: true });
    window.addEventListener('touchend', onPointerUp);

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();

        if (!isUserInteracting) {
            targetRotationY += 0.0025;
        }

        currentRotationY += (targetRotationY - currentRotationY) * 0.08;
        currentRotationX += (targetRotationX - currentRotationX) * 0.08;

        buildingGroup.rotation.y = currentRotationY;
        buildingGroup.rotation.x = currentRotationX;
        buildingGroup.position.y = Math.sin(elapsed * 1.4) * 0.12;

        renderer.render(scene, camera);
    }
    animate();

    const handleResize = () => {
        if (!container) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);
}

window.addEventListener('DOMContentLoaded', initHero3DBuilding);
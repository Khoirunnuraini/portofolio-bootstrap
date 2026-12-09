/* =========================================================
   KHOIRUN NURAINI — Portfolio Interactive Logic + GSAP 3
   ========================================================= */

// 1. GENERATOR SVG FALLBACK (Jika gambar lokal belum tersedia di folder)
function createFallbackSVG(filename, label, bgHex, textHex) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="550" viewBox="0 0 800 550">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${bgHex}"/>
                    <stop offset="100%" stop-color="#3E2415"/>
                </linearGradient>
            </defs>
            <rect width="800" height="550" fill="url(#g)"/>
            <rect x="30" y="30" width="740" height="490" rx="24" fill="none" stroke="${textHex}" stroke-width="2" stroke-dasharray="10 8" opacity="0.5"/>
            <circle cx="400" cy="215" r="44" fill="${textHex}" opacity="0.18"/>
            <text x="400" y="227" font-family="sans-serif" font-size="30" font-weight="bold" fill="${textHex}" text-anchor="middle">✦</text>
            <text x="400" y="300" font-family="sans-serif" font-size="23" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${label}</text>
            <text x="400" y="336" font-family="monospace" font-size="16" fill="${textHex}" text-anchor="middle">File: ${filename}</text>
        </svg>
    `;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// 2. KAMUS TERJEMAHAN DWI-BAHASA (INDONESIA & INGGRIS)
const translations = {
    id: {
        nav_about: "Tentang Saya",
        nav_projects: "Projek",
        nav_skills: "Skill",
        nav_certs: "Sertifikat",
        nav_contact: "Kontak",
        hero_welcome: "Selamat Datang",
        hero_greeting: "Halo, perkenalkan saya",
        hero_subtitle: "Pelajar TJKT SMKN 1 Blitar sekaligus Penari Tradisional & Modern Dance berprestasi yang memadukan ketelitian teknologi dengan keindahan seni gerak.",
        hero_cta_project: "Lihat Projek",
        hero_cta_contact: "Hubungi Saya",
        badge_dancer: "Tari & Dance",
        about_tag: "Tentang Saya",
        about_title: "Mengenal Lebih Dekat",
        about_desc: "Saya adalah pelajar SMKN 1 Blitar jurusan TJKT (Teknik Jaringan Komputer dan Telekomunikasi) yang juga aktif di bidang seni tari dan dance serta memiliki beberapa sertifikat kejuaraan.",
        about_card1_title: "Pelajar TJKT SMKN 1 Blitar",
        about_card1_desc: "Mendalami administrasi infrastruktur jaringan, manajemen basis data, serta pengembangan aplikasi perkantoran dan kasir.",
        about_card2_title: "Seni Tari, Dance & Kejuaraan",
        about_card2_desc: "Aktif tampil dan berkompetisi pada ajang seni tari tradisional maupun modern dance dengan raihan berbagai sertifikat kejuaraan.",
        proj_tag: "Karya & Praktikum",
        proj_title: "Projek Saya",
        proj_subtitle: "Hasil pengembangan sistem basis data dan aplikasi kasir yang telah saya bangun. Klik gambar untuk memperbesar.",
        view_detail: "Perbesar Gambar",
        proj1_title: "Projek Database",
        proj1_desc: "Perancangan struktur tabel relasional, normalisasi data, dan pengelolaan query basis data agar penyimpanan informasi berjalan rapi, aman, dan terstruktur.",
        proj2_badge: "Aplikasi Kasir",
        proj2_title: "Projek Kasir",
        proj2_desc: "Aplikasi transaksi kasir untuk pencatatan penjualan, kalkulasi total pembayaran otomatis, manajemen stok produk, serta laporan rekap transaksi harian.",
        skill_tag: "Kompetensi & Bakat",
        skill_title: "Skill Saya",
        skill_subtitle: "Kombinasi keahlian teknis di bidang TJKT & aplikasi serta kemampuan artistik dalam seni tari dan pertunjukan.",
        skill_cat_it: "Bidang TJKT & IT",
        sk_net: "Administrasi Jaringan",
        sk_db: "Manajemen Database",
        sk_pos: "Aplikasi Kasir & Perkantoran",
        skill_cat_art: "Bidang Seni Tari & Pertunjukan",
        sk_trad: "Tari Tradisional",
        sk_choreo: "Koreografi & Pertunjukan",
        sk_expr: "Ekspresi & Keluwesan Gerak",
        sk_team: "Kekompakan Tim Tari",
        cert_tag: "Pencapaian & Penghargaan",
        cert_title: "Sertifikat",
        cert_subtitle: "Sertifikat kompetensi utama serta 5 sertifikat kejuaraan seni tari dan dance. Klik gambar untuk membuka preview.",
        cert_main_title: "Sertifikat Kompetensi / Utama",
        cert_dance_heading: "Galeri 5 Sertifikat Kejuaraan Tari & Dance",
        cert_item_prefix: "Sertifikat Kejuaraan Tari & Dance",
        contact_tag: "Mari Terhubung",
        contact_title: "Kontak Saya",
        contact_subtitle: "Hubungi saya melalui email pribadi atau kunjungi akun Instagram saya untuk berkenalan maupun berkolaborasi.",
        contact_email_label: "Email Pribadi",
        btn_send_email: "Kirim Email",
        btn_copy: "Salin",
        contact_ig_label: "Instagram Pribadi",
        contact_ig_hint: "Kunjungi Profil Instagram",
        footer_note: "SMKN 1 Blitar • Teknik Jaringan Komputer & Telekomunikasi",
        lb_prev: "Sebelumnya",
        lb_next: "Berikutnya",
        toast_copied: "Alamat email berhasil disalin!"
    },
    en: {
        nav_about: "About Me",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_certs: "Certificates",
        nav_contact: "Contact",
        hero_welcome: "Welcome",
        hero_greeting: "Hello, I am",
        hero_subtitle: "A TJKT student at SMKN 1 Blitar as well as an accomplished Traditional & Modern Dancer combining technical precision with the art of movement.",
        hero_cta_project: "View Projects",
        hero_cta_contact: "Contact Me",
        badge_dancer: "Dance & Arts",
        about_tag: "About Me",
        about_title: "Get to Know Me",
        about_desc: "I am a student at SMKN 1 Blitar majoring in Computer and Network Engineering (TJKT), actively involved in traditional and modern dance, and have achieved several championship certificates.",
        about_card1_title: "TJKT Student at SMKN 1 Blitar",
        about_card1_desc: "Studying network infrastructure administration, database management, and office/cashier application development.",
        about_card2_title: "Dance, Choreography & Championships",
        about_card2_desc: "Actively performing and competing in traditional and modern dance competitions with multiple championship certificates.",
        proj_tag: "Works & Practice",
        proj_title: "My Projects",
        proj_subtitle: "Database systems and cashier applications I have built. Click any image to enlarge.",
        view_detail: "Zoom Image",
        proj1_title: "Database Project",
        proj1_desc: "Relational table structure design, data normalization, and SQL query management for neat, secure, and structured data storage.",
        proj2_badge: "Cashier App",
        proj2_title: "Cashier Application Project",
        proj2_desc: "Point-of-sale cashier application to record sales transactions, calculate automatic totals, manage inventory, and generate daily sales reports.",
        skill_tag: "Capabilities & Talents",
        skill_title: "My Skills",
        skill_subtitle: "A blend of technical skills in TJKT & applications alongside artistic abilities in dance and stage performance.",
        skill_cat_it: "TJKT & IT Field",
        sk_net: "Network Administration",
        sk_db: "Database Management",
        sk_pos: "Cashier & Office Applications",
        skill_cat_art: "Dance & Performing Arts",
        sk_trad: "Traditional Dance",
        sk_choreo: "Choreography & Performance",
        sk_expr: "Grace & Stage Expression",
        sk_team: "Dance Team Synchronization",
        cert_tag: "Achievements & Awards",
        cert_title: "Certificates",
        cert_subtitle: "Main competency certificate and 5 dance championship certificates. Click any image to open preview.",
        cert_main_title: "Competency / Main Certificate",
        cert_dance_heading: "Gallery of 5 Dance Championship Certificates",
        cert_item_prefix: "Dance Championship Certificate",
        contact_tag: "Let's Connect",
        contact_title: "Contact Me",
        contact_subtitle: "Reach out to me via personal email or visit my Instagram profile to connect or collaborate.",
        contact_email_label: "Personal Email",
        btn_send_email: "Send Email",
        btn_copy: "Copy",
        contact_ig_label: "Personal Instagram",
        contact_ig_hint: "Visit Instagram Profile",
        footer_note: "SMKN 1 Blitar • Computer & Network Engineering (TJKT)",
        lb_prev: "Previous",
        lb_next: "Next",
        toast_copied: "Email address copied to clipboard!"
    }
};

// State global bahasa aktif, indeks lightbox, dan instance modal Bootstrap
let currentLang = 'id';
let currentLightboxIndex = 0;
let bsLightboxModal = null;

// 3. DAFTAR SELURUH ITEM GAMBAR UNTUK LIGHTBOX (8 Gambar)
function getGalleryItems() {
    const t = translations[currentLang];
    const items = [
        { src: 'database.jpeg', title: t.proj1_title, desc: 'File: database.jpeg' },
        { src: 'kasir.jpeg', title: t.proj2_title, desc: 'File: kasir.jpeg' },
        { src: 'sertif.jpg', title: t.cert_main_title, desc: 'File: sertif.jpg' }
    ];
    for (let i = 1; i <= 5; i++) {
        items.push({
            src: `${i}.jpg`,
            title: `${t.cert_item_prefix} #${i}`,
            desc: `File: ${i}.jpg`
        });
    }
    return items;
}

// 4. RENDER OTOMATIS 5 KARTU SERTIFIKAT KEJUARAAN TARI & DANCE (1.jpg s/d 5.jpg)
function renderDanceCertificates() {
    const grid = document.getElementById('dance-certs-grid');
    if (!grid) return;

    const prefixText = translations[currentLang].cert_item_prefix;
    let html = '';

    for (let i = 1; i <= 5; i++) {
        const filename = `${i}.jpg`;
        const title = `${prefixText} #${i}`;
        const galleryIdx = i + 2; // Index 3 s/d 7 di getGalleryItems()

        html += `
            <div class="col-12 col-sm-6 col-lg-4 gsap-dance-cert">
                <div class="card h-100 bg-white border-tan rounded-4 p-3 shadow-sm card-lift cursor-pointer"
                     onclick="openLightboxByIndex(${galleryIdx})">
                    <div class="dance-cert-box rounded-3 overflow-hidden bg-cocoa-rich position-relative mb-3">
                        <img 
                            src="${filename}" 
                            alt="${title}" 
                            class="w-100 h-100 object-fit-cover showcase-img"
                            onerror="this.onerror=null; this.src=createFallbackSVG('${filename}', 'Kejuaraan Tari & Dance #${i}', '#563420', '#EFE3D6');"
                        >
                        <span class="badge bg-cocoa-deep text-white rounded-pill position-absolute top-0 end-0 m-2 px-3 py-1 fw-bold shadow-sm">
                            #${i}
                        </span>
                    </div>
                    <div class="d-flex align-items-center justify-content-between px-1">
                        <div class="overflow-hidden pe-2">
                            <h4 class="h6 fw-bold text-cocoa-deep text-truncate mb-0">${title}</h4>
                            <small class="text-muted-cocoa">File: ${filename}</small>
                        </div>
                        <i data-lucide="zoom-in" class="icon-sm text-walnut flex-shrink-0"></i>
                    </div>
                </div>
            </div>
        `;
    }

    grid.innerHTML = html;

    if (window.lucide) {
        lucide.createIcons();
    }
}

// 5. FUNGSI PENGALIH BAHASA (ID | EN)
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    const btnId = document.getElementById('btn-id');
    const btnEn = document.getElementById('btn-en');

    if (btnId && btnEn) {
        if (lang === 'id') {
            btnId.classList.replace('btn-lang-inactive', 'btn-lang-active');
            btnEn.classList.replace('btn-lang-active', 'btn-lang-inactive');
        } else {
            btnEn.classList.replace('btn-lang-inactive', 'btn-lang-active');
            btnId.classList.replace('btn-lang-active', 'btn-lang-inactive');
        }
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    renderDanceCertificates();
}

// 6. TUTUP MENU NAVBAR MOBILE SAAT LINK DIKLIK
function closeMobileMenu() {
    const navCollapseEl = document.getElementById('mainNavbar');
    if (navCollapseEl && navCollapseEl.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl) || new bootstrap.Collapse(navCollapseEl);
        bsCollapse.hide();
    }
}

// 7. SALIN ALAMAT EMAIL KE CLIPBOARD & TAMPILKAN TOAST BOOTSTRAP
function copyEmail() {
    const emailEl = document.getElementById('email-text');
    if (!emailEl) return;

    const emailText = emailEl.textContent.trim();

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(emailText);
    } else {
        const tempInput = document.createElement('input');
        tempInput.value = emailText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    }

    const toastEl = document.getElementById('copy-toast');
    const toastMsg = document.getElementById('toast-msg');
    if (toastEl && toastMsg) {
        toastMsg.textContent = translations[currentLang].toast_copied;
        const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2800 });
        bsToast.show();
    }
}

// 8. MODAL LIGHTBOX PREVIEW & NAVIGASI GAMBAR
function openLightboxByIndex(index) {
    const items = getGalleryItems();
    currentLightboxIndex = (index + items.length) % items.length;
    const item = items[currentLightboxIndex];

    const modalEl = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img');
    if (!modalEl || !imgEl) return;

    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.desc;
    document.getElementById('lightbox-counter').textContent = `${currentLightboxIndex + 1} / ${items.length}`;

    imgEl.onerror = function () {
        this.onerror = null;
        this.src = createFallbackSVG(item.src, item.title, '#563420', '#EFE3D6');
    };
    imgEl.src = item.src;

    if (!bsLightboxModal) {
        bsLightboxModal = new bootstrap.Modal(modalEl);
    }
    bsLightboxModal.show();
}

function navigateLightbox(step) {
    openLightboxByIndex(currentLightboxIndex + step);
}

// 9. INISIALISASI ANIMASI GSAP + SCROLLTRIGGER
function initGSAPAnimations() {
    // Pastikan library GSAP dan ScrollTrigger sudah termuat
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // A. Timeline Animasi Masuk pada Hero Section
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
        .from(".gsap-hero-item", {
            y: 30,
            opacity: 0,
            duration: 0.75,
            stagger: 0.14
        })
        .from(".gsap-hero-photo", {
            scale: 0.9,
            opacity: 0,
            duration: 0.85
        }, "-=0.5")
        .from(".gsap-float-badge", {
            scale: 0.7,
            opacity: 0,
            duration: 0.5,
            stagger: 0.15
        }, "-=0.35");

    // B. Animasi Melayang Halus Terus-Menerus pada Floating Badge Hero
    gsap.to(".gsap-float-badge", {
        y: -7,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4
    });

    // C. Animasi Stagger pada Kartu Bento Grid (Section About)
    gsap.from(".gsap-bento-card", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            once: true
        },
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: "power2.out"
    });

    // D. Animasi Header Setiap Section
    gsap.utils.toArray(".gsap-section-head").forEach((head) => {
        gsap.from(head, {
            scrollTrigger: {
                trigger: head,
                start: "top 85%",
                once: true
            },
            y: 25,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out"
        });
    });

    // E. Animasi Projek Horizontal Masuk dari Kiri & Kanan
    gsap.from(".gsap-project-left", {
        scrollTrigger: {
            trigger: ".gsap-project-left",
            start: "top 82%",
            once: true
        },
        x: -45,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from(".gsap-project-right", {
        scrollTrigger: {
            trigger: ".gsap-project-right",
            start: "top 82%",
            once: true
        },
        x: 45,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    // F. Animasi Kartu Skill & Chip Keahlian
    gsap.from(".gsap-skill-card", {
        scrollTrigger: {
            trigger: "#skills",
            start: "top 80%",
            once: true
        },
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: "power2.out"
    });

    // G. Animasi Sertifikat Utama & Galeri 5 Sertifikat Tari
    gsap.from(".gsap-featured-cert", {
        scrollTrigger: {
            trigger: ".gsap-featured-cert",
            start: "top 82%",
            once: true
        },
        y: 35,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out"
    });

    gsap.from(".gsap-dance-cert", {
        scrollTrigger: {
            trigger: "#dance-certs-grid",
            start: "top 82%",
            once: true
        },
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out"
    });

    // H. Animasi Panel Kontak
    gsap.from(".gsap-contact-box", {
        scrollTrigger: {
            trigger: "#contact",
            start: "top 82%",
            once: true
        },
        scale: 0.96,
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out"
    });
}

// 10. JALANKAN SELURUH INISIALISASI SAAT HALAMAN SIAP
document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Navigasi keyboard (Panah Kiri & Kanan) saat Lightbox terbuka
    document.addEventListener('keydown', (e) => {
        const modalEl = document.getElementById('lightbox-modal');
        if (modalEl && modalEl.classList.contains('show')) {
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });

    // Render kartu sertifikat tari terlebih dahulu agar elemennya siap dianimasikan GSAP
    renderDanceCertificates();

    if (window.lucide) {
        lucide.createIcons();
    }

    // Jalankan animasi GSAP
    initGSAPAnimations();
});
// ==========================================
// DAFTAR ISI
// 1. Navbar (menu HP dan dropdown)
// 2. Dropdown bahasa
// 3. Ganti bahasa
// 4. Pencarian
// 5. Slider gambar hero
// 6. Pop-up destinasi
// 7. Pop-up panduan wisata
// 8. Pop-up budaya dan tokoh
// 9. Pop-up galeri
// 10. Tombol Escape
// 11. Slider Gurindam 12
// 12. Slider event dan berita
// 13. Pop-up event dan berita
// ==========================================


// ==========================================
// 1. NAVBAR (MENU HP DAN DROPDOWN)
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

// Membuka dan menutup menu di HP
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}


// Mencari dropdown Tentang

let aboutDropdown = null;

document.querySelectorAll(".nav-menu .nav-dropdown").forEach(function (dropdown) {
    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (!aboutDropdown && toggle) {
        const label = toggle.textContent.toLowerCase();

        if (label.includes("tentang") || label.includes("about us")) {
            aboutDropdown = dropdown;
        }
    }
});

// Memberi class khusus, supaya dropdown Tentang hanya terbuka saat diklik
if (aboutDropdown) {
    aboutDropdown.classList.add("about-dropdown");
}


// Fungsi membuka atau menutup dropdown

function toggleDropdown(dropdown, link) {
    dropdown.classList.toggle("open");

    if (dropdown.classList.contains("open")) {
        link.setAttribute("aria-expanded", "true");
    } else {
        link.setAttribute("aria-expanded", "false");
    }
}


// Fungsi menutup dropdown

function closeDropdown(dropdown) {
    dropdown.classList.remove("open");

    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
    }
}


// Mengatur klik pada menu

navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {

        // Jika yang diklik adalah tombol dropdown
        if (link.classList.contains("dropdown-toggle")) {
            const parentDropdown = link.closest(".nav-dropdown");

            // Dropdown Tentang (semua ukuran layar),
            // atau dropdown lain di layar HP
            if (parentDropdown && (parentDropdown === aboutDropdown || window.innerWidth <= 768)) {
                event.preventDefault();
                toggleDropdown(parentDropdown, link);
            }

            return;
        }

        // Jika yang diklik link biasa: tutup menu HP
        if (navMenu) {
            navMenu.classList.remove("active");
        }

        // Tutup semua dropdown yang terbuka
        document.querySelectorAll(".nav-dropdown.open").forEach(function (dropdown) {
            closeDropdown(dropdown);
        });
    });
});


// Menutup dropdown Tentang jika area luar diklik

document.addEventListener("click", function (event) {
    if (aboutDropdown && !aboutDropdown.contains(event.target) && aboutDropdown.classList.contains("open")) {
        closeDropdown(aboutDropdown);
    }
});


// ==========================================
// 2. DROPDOWN BAHASA
// ==========================================

const languageButton = document.getElementById("languageButton");
const languageMenu = document.getElementById("languageMenu");
const currentFlag = document.getElementById("currentFlag");
const languageOptions = document.querySelectorAll(".language-option");

if (languageButton && languageMenu) {
    languageButton.addEventListener("click", function () {
        languageMenu.classList.toggle("show");
        document.getElementById("searchBox").classList.remove("show"); // tutup pencarian
    });
}

// Menutup dropdown bahasa jika area luar diklik
document.addEventListener("click", function (event) {
    if (languageButton && languageMenu && !languageButton.contains(event.target) && !languageMenu.contains(event.target)) {
        languageMenu.classList.remove("show");
    }
});


// ==========================================
// 3. GANTI BAHASA
// ==========================================

function changeLanguage(language) {

    // Mengganti teks
    const elements = document.querySelectorAll("[data-id]");

    elements.forEach(function (element) {
        const text = element.getAttribute("data-" + language);

        if (text !== null) {
            element.textContent = text;
        }
    });

    // Mengganti placeholder pencarian
    const placeholders = document.querySelectorAll("[data-id-placeholder]");

    placeholders.forEach(function (element) {
        const text = element.getAttribute("data-" + language + "-placeholder");

        if (text !== null) {
            element.placeholder = text;
        }
    });

    // Mengganti bendera
    if (currentFlag) {
        if (language === "en") {
            currentFlag.src = "gambar/Flag_of_UK.jpg";
            currentFlag.alt = "English";
        } else {
            currentFlag.src = "gambar/Flag_of_Indonesia.png";
            currentFlag.alt = "Indonesia";
        }
    }

    // Menyimpan pilihan bahasa di browser
    localStorage.setItem("selectedLanguage", language);

    // Menutup dropdown bahasa
    if (languageMenu) {
        languageMenu.classList.remove("show");
    }
}

// Tombol pilihan bahasa
languageOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        const language = option.getAttribute("data-language");
        changeLanguage(language);
    });
});

// Memakai bahasa yang tersimpan (jika belum ada, pakai Indonesia)
let savedLanguage = localStorage.getItem("selectedLanguage");

if (!savedLanguage) {
    savedLanguage = "id";
}

changeLanguage(savedLanguage);


// ==========================================
// 4. PENCARIAN
// ==========================================

const searchButton = document.getElementById("searchButton");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");

// Membuka kotak pencarian
if (searchButton && searchBox) {
    searchButton.addEventListener("click", function () {
        searchBox.classList.toggle("show");

        if (searchBox.classList.contains("show") && searchInput) {
            searchInput.focus();
        }
    });
}
// Menutup pencarian jika klik di luar
document.addEventListener("click", function (event) {
    if (
        searchBox &&
        !searchBox.contains(event.target) &&
        !searchButton.contains(event.target)
    ) {
        searchBox.classList.remove("show");
    }
});

// Mencari kata pada setiap section
function searchWebsite() {
    if (!searchInput) {
        return;
    }

    const keyword = searchInput.value.toLowerCase().trim();

    if (keyword === "") {
        return;
    }

    const sections = document.querySelectorAll("main section");

    // Berhenti di section pertama yang cocok
    for (let i = 0; i < sections.length; i++) {
        if (sections[i].textContent.toLowerCase().includes(keyword)) {
            sections[i].scrollIntoView({ behavior: "smooth" });
            return;
        }
    }

    // Jika tidak ditemukan
    if (localStorage.getItem("selectedLanguage") === "en") {
        alert("Information not found.");
    } else {
        alert("Informasi tidak ditemukan.");
    }
}

// Pencarian dengan tombol Cari
if (searchSubmit) {
    searchSubmit.addEventListener("click", searchWebsite);
}

// Pencarian dengan tombol Enter
if (searchInput) {
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchWebsite();
        }
    });
}


// ==========================================
// 5. SLIDER GAMBAR HERO
// ==========================================

const heroImages = document.querySelectorAll(".hero-image");
let currentSlide = 0;

if (heroImages.length > 1) {

    // Ganti gambar setiap 5 detik
    setInterval(function () {
        heroImages[currentSlide].classList.remove("active");

        currentSlide++;

        if (currentSlide >= heroImages.length) {
            currentSlide = 0;
        }

        heroImages[currentSlide].classList.add("active");
    }, 5000);
}


// ==========================================
// 6. POP-UP DESTINASI (bagian dinda)
// ==========================================

// Data destinasi (ID / EN) dan foto pop-up.
// Untuk menambah destinasi: tambahkan data di sini dan data-destination yang sama di index.html.
const destinationData = {

    masjid: {
        category: { id: "Wisata Religi", en: "Religious Tourism" },
        title: { id: "Masjid Raya Sultan Riau", en: "Sultan Riau Grand Mosque" },
        description: {
            id: "Masjid Raya Sultan Riau merupakan salah satu bangunan bersejarah yang menjadi ikon Pulau Penyengat. Masjid ini dikenal dengan nilai sejarah dan arsitektur khasnya, serta menjadi tujuan utama wisata religi di pulau ini.",
            en: "The Sultan Riau Grand Mosque is one of the historic buildings that has become an icon of Penyengat Island. It is known for its history and distinctive architecture, and is the main religious tourism destination on the island."
        },
        facts: [
            { id: "Ikon Pulau Penyengat", en: "Icon of Penyengat Island" },
            { id: "13 kubah", en: "13 domes" },
            { id: "Wisata religi", en: "Religious tourism" }
        ],
        images: [
            { src: "gambar/gambar_masjid.jpg", id: "Tampak depan Masjid Raya Sultan Riau", en: "Front view of the Sultan Riau Grand Mosque" },
            { src: "gambar/masjid penyengat.jpg", id: "Masjid Raya Sultan Riau dilihat dari atas", en: "Aerial view of the Sultan Riau Grand Mosque" }
        ]
    },

    istana: {
        category: { id: "Situs Sejarah", en: "Historic Site" },
        title: { id: "Istana Kantor", en: "Istana Kantor Palace" },
        description: {
            id: "Istana Kantor merupakan salah satu peninggalan sejarah di Pulau Penyengat yang berkaitan dengan pemerintahan Yang Dipertuan Muda pada masa Kesultanan Riau-Lingga.",
            en: "Istana Kantor is one of the historic remains on Penyengat Island, associated with the administration of the Yang Dipertuan Muda during the Riau-Lingga Sultanate."
        },
        facts: [
            { id: "Pemerintahan Yang Dipertuan Muda", en: "Yang Dipertuan Muda administration" },
            { id: "Peninggalan Kesultanan Riau-Lingga", en: "Riau-Lingga Sultanate heritage" }
        ],
        images: [
            { src: "gambar/istana-kantor.jpg", id: "Bangunan Istana Kantor", en: "The Istana Kantor building" }
        ]
    },

    balai: {
        category: { id: "Wisata Budaya", en: "Cultural Tourism" },
        title: { id: "Balai Adat", en: "Traditional Malay Hall" },
        description: {
            id: "Balai Adat menjadi salah satu tempat untuk mengenal bentuk arsitektur tradisional dan identitas budaya Melayu di Pulau Penyengat.",
            en: "The Traditional Malay Hall is a place to learn about traditional architecture and Malay cultural identity on Penyengat Island."
        },
        facts: [
            { id: "Arsitektur Melayu", en: "Malay architecture" },
            { id: "Identitas budaya Melayu", en: "Malay cultural identity" }
        ],
        images: [
            { src: "gambar/balai adat.webp", id: "Bangunan Balai Adat dengan atap khas Melayu", en: "The Traditional Malay Hall with its Malay-style roof" }
        ]
    },

    engku: {
        category: { id: "Wisata Religi", en: "Religious Tourism" },
        title: { id: "Makam Engku Putri", en: "Engku Putri Tomb" },
        description: {
            id: "Kompleks makam Engku Putri Raja Hamidah merupakan salah satu situs bersejarah yang berkaitan erat dengan perjalanan Kesultanan Riau-Lingga. Pulau Penyengat sendiri diserahkan kepadanya sebagai mas kawin pada tahun 1803.",
            en: "The tomb complex of Engku Putri Raja Hamidah is a historic site closely tied to the journey of the Riau-Lingga Sultanate. Penyengat Island itself was given to her as a dowry in 1803."
        },
        facts: [
            { id: "Engku Putri Raja Hamidah", en: "Engku Putri Raja Hamidah" },
            { id: "Mas kawin pulau tahun 1803", en: "Island given as dowry in 1803" },
            { id: "Wisata religi", en: "Religious tourism" }
        ],
        images: [
            { src: "gambar/engku putri.JPG", id: "Bagian dalam makam Engku Putri", en: "Inside the Engku Putri tomb" },
            { src: "gambar/raja hamidah makam.jpg", id: "Nisan Engku Putri Raja Hamidah dari dekat", en: "Close view of the tombstone of Engku Putri Raja Hamidah" }
    
        ]
    },

    rah: {
        category: { id: "Tokoh dan Sastra", en: "Figure and Literature" },
        title: { id: "Makam Raja Ali Haji", en: "Raja Ali Haji Tomb" },
        description: {
            id: "Makam Raja Ali Haji merupakan salah satu situs bersejarah yang berkaitan dengan tokoh besar sastra dan bahasa Melayu, pengarang Gurindam Dua Belas.",
            en: "The tomb of Raja Ali Haji is a historic site linked to a great figure of Malay literature and language, the author of Gurindam Dua Belas."
        },
        facts: [
            { id: "Pengarang Gurindam Dua Belas", en: "Author of Gurindam Dua Belas" },
            { id: "Sastra dan bahasa Melayu", en: "Malay literature and language" }
        ],
        images: [
            { src: "gambar/raja ali haji makam.jpg", id: "Makam Raja Ali Haji", en: "The Raja Ali Haji tomb" },
            { src: "gambar/komplek makam.jpg", id: "Kompleks Makam Raja Ali Haji", en: "Raja Ali Haji tomb complex" }
        ]
    },

    museum: {
        category: { id: "Wisata Edukasi", en: "Educational Tourism" },
        title: { id: "Museum & Monumen Bahasa", en: "Museum & Language Monument" },
        description: {
            id: "Museum dan Monumen Bahasa Nasional dikembangkan di kawasan Bukit Nibung sebagai penanda peran Pulau Penyengat dalam tumbuhnya akar Bahasa Indonesia. Tempat ini melengkapi rute wisata sejarah dan sastra Melayu di pulau.",
            en: "The National Language Museum and Monument is being developed in the Bukit Nibung area as a landmark of Penyengat Island's role in the growth of the roots of the Indonesian language. It complements the island's route of Malay history and literature."
        },
        facts: [
            { id: "Penanda akar Bahasa Indonesia", en: "Landmark of the roots of Indonesian" },
            { id: "Kawasan Bukit Nibung", en: "Bukit Nibung area" },
            { id: "Wisata edukasi bahasa dan sastra", en: "Language and literature educational tourism" }
        ],
        images: [
            { src: "gambar/tugu-bahasa.jpeg", id: "Gambar rancangan Monumen Bahasa Nasional", en: "Design image of the National Language Monument", pos: "center 35%" }
        ]
    }
};

const modalLabels = {
    factsLabel: { id: "Fakta singkat", en: "Quick facts" },
    close: { id: "Tutup", en: "Close" }
};

const destinationCards = document.querySelectorAll(".destination-card");
const destinationModal = document.getElementById("destinationModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");
const modalMainImage = document.getElementById("modalMainImage");
const modalThumbs = document.getElementById("modalThumbs");
const modalCategory = document.getElementById("modalCategory");
const modalFacts = document.getElementById("modalFacts");
const modalFactsLabel = document.getElementById("modalFactsLabel");

let lastFocusedElement = null;
let activeDestination = null;


// Mengambil bahasa yang sedang dipakai
function getCurrentLanguage() {
    if (localStorage.getItem("selectedLanguage") === "en") {
        return "en";
    }

    return "id";
}


// Mengambil posisi foto (jika tidak diatur, di tengah)
function getImagePosition(image) {
    if (image.pos) {
        return image.pos;
    }

    return "center";
}


// Menampilkan foto utama di pop-up
function showModalImage(image, language) {
    modalMainImage.src = encodeURI(image.src);
    modalMainImage.alt = image[language];
    modalMainImage.style.objectFit = "cover";
    modalMainImage.style.objectPosition = getImagePosition(image);
    modalMainImage.style.display = "block";
}


// Mengisi pop-up sesuai destinasi dan bahasa
function renderDestinationModal(key, language) {
    const data = destinationData[key];

    if (!data) {
        return;
    }

    modalCategory.textContent = data.category[language];
    modalTitle.textContent = data.title[language];
    modalDescription.textContent = data.description[language];
    modalFactsLabel.textContent = modalLabels.factsLabel[language];
    modalClose.setAttribute("aria-label", modalLabels.close[language]);

    // Daftar fakta
    modalFacts.innerHTML = "";

    data.facts.forEach(function (fact) {
        const item = document.createElement("li");
        item.textContent = fact[language];
        modalFacts.appendChild(item);
    });

    showModalImage(data.images[0], language);

    // Foto kecil (disembunyikan jika fotonya hanya satu)
    modalThumbs.innerHTML = "";

    if (data.images.length < 2) {
        modalThumbs.classList.add("single");
    } else {
        modalThumbs.classList.remove("single");
    }

    data.images.forEach(function (image, index) {
        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "modal-thumb";

        if (index === 0) {
            thumb.classList.add("active");
        }

        const img = document.createElement("img");
        img.src = encodeURI(image.src);
        img.alt = image[language];
        img.style.objectPosition = getImagePosition(image);
        thumb.appendChild(img);

        thumb.addEventListener("click", function () {
            showModalImage(image, getCurrentLanguage());

            modalThumbs.querySelectorAll(".modal-thumb").forEach(function (otherThumb) {
                otherThumb.classList.remove("active");
            });

            thumb.classList.add("active");
        });

        modalThumbs.appendChild(thumb);
    });
}


// Menampilkan kotak pop-up
function showDestinationModal() {
    destinationModal.classList.add("show");
    destinationModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalClose) {
        modalClose.focus();
    }
}


// Membuka pop-up destinasi
function openDestinationModal(key) {
    if (!destinationModal || !destinationData[key]) {
        return;
    }

    lastFocusedElement = document.activeElement;
    activeDestination = key;

    renderDestinationModal(key, getCurrentLanguage());
    showDestinationModal();
}


// Menutup pop-up destinasi
function closeDestinationModal() {
    if (!destinationModal) {
        return;
    }

    destinationModal.classList.remove("show");
    destinationModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeDestination = null;

    if (lastFocusedElement && lastFocusedElement.focus) {
        lastFocusedElement.focus();
    }
}


// Kartu membuka pop-up (klik, Enter, atau Spasi)
destinationCards.forEach(function (card) {
    const key = card.getAttribute("data-destination");

    card.addEventListener("click", function () {
        openDestinationModal(key);
    });

    card.addEventListener("keydown", function (event) {
        if (event.target === card && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openDestinationModal(key);
        }
    });
});

// Tombol X
if (modalClose) {
    modalClose.addEventListener("click", closeDestinationModal);
}

// Klik area luar pop-up
if (destinationModal) {
    destinationModal.addEventListener("click", function (event) {
        if (event.target === destinationModal) {
            closeDestinationModal();
        }
    });
}

// Tombol Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && activeDestination) {
        closeDestinationModal();
    }
});


// Teks alt gambar mengikuti bahasa
function updateImageAlt() {
    const language = getCurrentLanguage();

    document.querySelectorAll("[data-id-alt]").forEach(function (img) {
        const alt = img.getAttribute("data-" + language + "-alt");

        if (alt !== null) {
            img.alt = alt;
        }
    });

    // Jika pop-up sedang terbuka, isinya ikut berganti bahasa
    if (activeDestination) {
        renderDestinationModal(activeDestination, language);
    }
}

updateImageAlt();

languageOptions.forEach(function (option) {
    option.addEventListener("click", updateImageAlt);
});


// ==========================================
// 7. POP-UP PANDUAN WISATA
// ==========================================

const guideMoreButtons = document.querySelectorAll(".guide-more");
const guideModal = document.getElementById("guideModal");
const guideModalClose = document.getElementById("guideModalClose");
const guideModalTitle = document.getElementById("guideModalTitle");
const guideModalCategory = document.getElementById("guideModalCategory");
const guideModalPanels = document.querySelectorAll(".guide-modal-panel");

let activeGuide = null;
let activeGuideCard = null;
let lastGuideFocus = null;
let previousGuideBodyOverflow = "";


// Judul pop-up diambil dari card
function updateGuideModalHeading() {
    if (!activeGuideCard) {
        return;
    }

    const cardTitle = activeGuideCard.querySelector("h3");
    const cardLabel = activeGuideCard.querySelector(".guide-card-label");

    if (cardTitle) {
        guideModalTitle.textContent = cardTitle.textContent.trim();
    }

    if (cardLabel) {
        guideModalCategory.textContent = cardLabel.textContent.trim();
    }
}


// Membuka pop-up panduan
function openGuideModal(key, button) {
    if (!guideModal) {
        return;
    }

    const card = button.closest(".simple-card");

    if (!card) {
        return;
    }

    activeGuide = key;
    activeGuideCard = card;
    lastGuideFocus = button;

    // Hanya isi yang sesuai card yang ditampilkan
    guideModalPanels.forEach(function (panel) {
        if (panel.getAttribute("data-guide-panel") === key) {
            panel.classList.add("active");
        } else {
            panel.classList.remove("active");
        }
    });

    updateGuideModalHeading();

    // Mengunci scroll halaman
    previousGuideBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    guideModal.classList.add("show");
    guideModal.setAttribute("aria-hidden", "false");

    if (guideModalClose) {
        guideModalClose.focus();
    }
}


// Menutup pop-up panduan
function closeGuideModal() {
    if (!guideModal || !activeGuide) {
        return;
    }

    guideModal.classList.remove("show");
    guideModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousGuideBodyOverflow;

    activeGuide = null;
    activeGuideCard = null;

    // Fokus kembali ke tombol sebelumnya
    if (lastGuideFocus) {
        lastGuideFocus.focus();
    }

    lastGuideFocus = null;
}


// Tombol Selengkapnya
guideMoreButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        const card = button.closest(".simple-card");

        if (card) {
            const key = card.getAttribute("data-guide");

            if (key) {
                openGuideModal(key, button);
            }
        }
    });
});

// Tombol X
if (guideModalClose) {
    guideModalClose.addEventListener("click", closeGuideModal);
}

// Klik area luar pop-up
if (guideModal) {
    guideModal.addEventListener("click", function (event) {
        if (event.target === guideModal) {
            closeGuideModal();
        }
    });
}

// Judul ikut berganti bahasa
languageOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        if (activeGuide) {
            updateGuideModalHeading();
        }
    });
});

// Tombol Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && activeGuide) {
        closeGuideModal();
    }
});


// ==========================================
// 8. POP-UP BUDAYA DAN TOKOH
// (memakai kotak pop-up yang sama dengan destinasi)
// ==========================================

const budayaButtons = document.querySelectorAll("#budaya .detail-button");

budayaButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (!destinationModal) {
            return;
        }

        const language = getCurrentLanguage();

        let category = "Budaya & Tokoh";
        let title = button.getAttribute("data-title");
        let description = button.getAttribute("data-description");

        // Jika bahasa Inggris, pakai teks Inggris (kalau ada)
        if (language === "en") {
            category = "Culture & Figure";

            if (button.getAttribute("data-title-en")) {
                title = button.getAttribute("data-title-en");
            }

            if (button.getAttribute("data-description-en")) {
                description = button.getAttribute("data-description-en");
            }
        }

        modalCategory.textContent = category;
        modalTitle.textContent = title;
        modalDescription.textContent = description;

        // Pop-up ini tidak memakai fakta dan foto kecil
        modalFactsLabel.textContent = "";
        modalFacts.innerHTML = "";
        modalThumbs.innerHTML = "";
        modalThumbs.classList.add("single");

        // Foto diambil dari card, jika berhasil dimuat
        const card = button.closest(".card");
        let cardImage = null;

        if (card) {
            cardImage = card.querySelector("img");
        }

        if (cardImage && cardImage.style.display !== "none") {
            modalMainImage.src = cardImage.src;
            modalMainImage.alt = cardImage.alt;
            modalMainImage.style.objectFit = "contain";
            modalMainImage.style.objectPosition = "center";
            modalMainImage.style.display = "block";
        } else {
            modalMainImage.style.display = "none";
        }

        lastFocusedElement = button;
        activeDestination = "budaya";
        showDestinationModal();
    });
});


// ==========================================
// 9. POP-UP GALERI
// ==========================================

const galleryItems = document.querySelectorAll(".gallery-item");
const galleryModal = document.getElementById("galleryModal");
const galleryModalImage = document.getElementById("galleryModalImage");
const galleryClose = document.getElementById("galleryClose");

// Foto diklik
galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
        const image = item.querySelector("img");

        if (!image || !galleryModalImage || !galleryModal) {
            return;
        }

        galleryModalImage.src = image.src;
        galleryModalImage.alt = image.alt;
        galleryModal.classList.add("show");
    });
});

// Tombol X
if (galleryClose && galleryModal) {
    galleryClose.addEventListener("click", function () {
        galleryModal.classList.remove("show");
    });
}

// Klik area luar foto
if (galleryModal) {
    galleryModal.addEventListener("click", function (event) {
        if (event.target === galleryModal) {
            galleryModal.classList.remove("show");
        }
    });
}


// ==========================================
// 10. TOMBOL ESCAPE
// ==========================================

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
        return;
    }

    if (destinationModal) {
        destinationModal.classList.remove("show");
    }

    if (galleryModal) {
        galleryModal.classList.remove("show");
    }

    if (languageMenu) {
        languageMenu.classList.remove("show");
    }

    if (searchBox) {
        searchBox.classList.remove("show");
    }

    if (aboutDropdown) {
        closeDropdown(aboutDropdown);
    }
});


// ==========================================
// FUNGSI BANTUAN UNTUK KEDUA SLIDER
// ==========================================

// Jumlah card yang tampil sesuai lebar layar
function getVisibleCards() {
    if (window.innerWidth <= 480) {
        return 1;
    }

    if (window.innerWidth <= 768) {
        return 2;
    }

    return 3;
}

// Jarak satu kali geser = lebar card + jarak antar card
function getStepWidth(track, card) {
    const cardWidth = card.getBoundingClientRect().width;
    let gap = parseFloat(getComputedStyle(track).gap);

    if (isNaN(gap)) {
        gap = 0;
    }

    return cardWidth + gap;
}


// ==========================================
// 11. SLIDER GURINDAM 12
// ==========================================

const gurindamTrack = document.getElementById("gurindamTrack");
const gurindamPrev = document.getElementById("gurindamPrev");
const gurindamNext = document.getElementById("gurindamNext");
const gurindamPagination = document.getElementById("gurindamPagination");

if (gurindamTrack && gurindamPrev && gurindamNext) {

    const gurindamCards = gurindamTrack.querySelectorAll(".gurindam-card");
    let gurindamIndex = 0;

    // Posisi geser paling akhir
    function getMaxGurindamIndex() {
        return Math.max(0, gurindamCards.length - getVisibleCards());
    }

    function updateGurindamSlider() {
        if (gurindamCards.length === 0) {
            return;
        }

        const maxIndex = getMaxGurindamIndex();

        if (gurindamIndex > maxIndex) {
            gurindamIndex = maxIndex;
        }

        const moveDistance = getStepWidth(gurindamTrack, gurindamCards[0]) * gurindamIndex;
        gurindamTrack.style.transform = "translateX(-" + moveDistance + "px)";

        // Tombol panah dimatikan di awal dan akhir
        gurindamPrev.disabled = gurindamIndex === 0;
        gurindamNext.disabled = gurindamIndex === maxIndex;

        // Nomor halaman (01, 02, dan seterusnya)
        if (gurindamPagination) {
            const currentElement = gurindamPagination.querySelector(".gurindam-current");
            let currentNumber = gurindamIndex + 1;

            if (currentNumber < 10) {
                currentNumber = "0" + currentNumber;
            }

            if (currentElement) {
                currentElement.textContent = currentNumber;
            }
        }
    }

    gurindamNext.addEventListener("click", function () {
        if (gurindamIndex < getMaxGurindamIndex()) {
            gurindamIndex++;
            updateGurindamSlider();
        }
    });

    gurindamPrev.addEventListener("click", function () {
        if (gurindamIndex > 0) {
            gurindamIndex--;
            updateGurindamSlider();
        }
    });

    window.addEventListener("resize", updateGurindamSlider);

    updateGurindamSlider();
}


// ==========================================
// 12. SLIDER EVENT DAN BERITA
// ==========================================

const eventViewport = document.querySelector(".event-news-viewport");
const eventTrack = document.querySelector(".event-news-track");
const eventPrev = document.querySelector(".event-news-prev");
const eventNext = document.querySelector(".event-news-next");

if (eventViewport && eventTrack && eventPrev && eventNext) {

    const eventCards = eventTrack.querySelectorAll(".event-news-card");
    let eventIndex = 0;

    function getMaxEventIndex() {
        return Math.max(0, eventCards.length - getVisibleCards());
    }

    // Posisi geser slider saat ini (dalam pixel)
    function getCurrentPosition() {
        const matrix = new DOMMatrix(getComputedStyle(eventTrack).transform);
        return matrix.m41;
    }

    function updateEventSlider() {
        if (eventCards.length === 0) {
            return;
        }

        const stepWidth = getStepWidth(eventTrack, eventCards[0]);
        const maxIndex = getMaxEventIndex();

        // Posisi dijaga antara 0 dan posisi maksimal
        eventIndex = Math.max(0, Math.min(eventIndex, maxIndex));

        const moveDistance = stepWidth * eventIndex;
        eventTrack.style.transform = "translateX(-" + moveDistance + "px)";

        eventPrev.disabled = eventIndex === 0;
        eventNext.disabled = eventIndex >= maxIndex;
    }

    eventNext.addEventListener("click", function () {
        if (eventIndex < getMaxEventIndex()) {
            eventIndex++;
            updateEventSlider();
        }
    });

    eventPrev.addEventListener("click", function () {
        if (eventIndex > 0) {
            eventIndex--;
            updateEventSlider();
        }
    });


    // Geser dengan mouse (drag)

    let isDragging = false;
    let startX = 0;
    let startPosition = 0;

    // Tombol mouse ditekan
    eventViewport.addEventListener("mousedown", function (event) {
        if (event.button !== 0) {
            return;
        }

        isDragging = true;
        startX = event.clientX;
        startPosition = getCurrentPosition();

        eventTrack.style.transition = "none";
        eventViewport.classList.add("dragging");
    });

    // Mouse digerakkan
    window.addEventListener("mousemove", function (event) {
        if (!isDragging) {
            return;
        }

        const distance = event.clientX - startX;
        const maxPosition = -getMaxEventIndex() * getStepWidth(eventTrack, eventCards[0]);

        // Posisi tidak boleh melewati batas awal dan akhir
        let newPosition = startPosition + distance;
        newPosition = Math.min(0, Math.max(maxPosition, newPosition));

        eventTrack.style.transform = "translateX(" + newPosition + "px)";
    });

    // Tombol mouse dilepas: geser ke card terdekat
    window.addEventListener("mouseup", function () {
        if (!isDragging) {
            return;
        }

        isDragging = false;

        eventViewport.classList.remove("dragging");
        eventTrack.style.transition = "transform 0.4s ease";

        const position = Math.abs(getCurrentPosition());
        eventIndex = Math.round(position / getStepWidth(eventTrack, eventCards[0]));

        updateEventSlider();
    });

    // Mencegah gambar ikut terseret
    eventViewport.addEventListener("dragstart", function (event) {
        event.preventDefault();
    });

    window.addEventListener("resize", updateEventSlider);

    updateEventSlider();
}


// ==========================================
// 13. POP-UP EVENT DAN BERITA
// ==========================================

const eventCardsPopup = document.querySelectorAll(".event-news-card");
const eventModal = document.getElementById("eventModal");
const eventModalClose = document.getElementById("eventModalClose");
const eventModalImage = document.getElementById("eventModalImage");
const eventModalCategory = document.getElementById("eventModalCategory");
const eventModalMeta = document.getElementById("eventModalMeta");
const eventModalTitle = document.getElementById("eventModalTitle");
const eventModalDescription = document.getElementById("eventModalDescription");

let previousEventFocus = null;


// Membuka pop-up
function openEventModal(card) {
    const image = card.querySelector("img");
    const category = card.querySelector(".event-news-category");
    const meta = card.querySelector(".event-news-meta");
    const title = card.querySelector("h3");

    if (!eventModal || !title) {
        return;
    }

    // Mengambil informasi dari card
    if (image) {
        eventModalImage.src = image.src;
        eventModalImage.alt = image.alt;
    } else {
        eventModalImage.src = "";
        eventModalImage.alt = "";
    }

    if (category) {
        eventModalCategory.textContent = category.textContent;
    } else {
        eventModalCategory.textContent = "";
    }

    if (meta) {
        // Merapikan spasi berlebih
        eventModalMeta.textContent = meta.textContent.replace(/\s+/g, " ").trim();
    } else {
        eventModalMeta.textContent = "";
    }

    eventModalTitle.textContent = title.textContent.trim();

    let description = card.getAttribute("data-description");

    if (!description) {
        description = "Informasi lengkap mengenai berita atau kegiatan ini akan ditambahkan.";
    }

    eventModalDescription.textContent = description;

    // Menampilkan pop-up
    previousEventFocus = card;
    document.body.style.overflow = "hidden";
    eventModal.classList.add("show");
    eventModal.setAttribute("aria-hidden", "false");
    eventModalClose.focus();
}


// Menutup pop-up
function closeEventModal() {
    if (!eventModal || !eventModal.classList.contains("show")) {
        return;
    }

    eventModal.classList.remove("show");
    eventModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (previousEventFocus) {
        previousEventFocus.focus();
    }
}


// Semua card bisa diklik atau dibuka dengan keyboard
eventCardsPopup.forEach(function (card) {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    card.addEventListener("click", function () {
        openEventModal(card);
    });

    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openEventModal(card);
        }
    });
});

// Tombol X
if (eventModalClose) {
    eventModalClose.addEventListener("click", closeEventModal);
}

// Klik area luar pop-up
if (eventModal) {
    eventModal.addEventListener("click", function (event) {
        if (event.target === eventModal) {
            closeEventModal();
        }
    });
}

// Tombol Escape (closeEventModal hanya bekerja jika pop-up terbuka)
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeEventModal();
    }
});
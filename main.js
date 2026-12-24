// ==========================================
// 1. MENU HAMBURGER DAN DROPDOWN TENTANG
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}


// Mencari dropdown Tentang

const navLinks = document.querySelectorAll(".nav-menu a");

const aboutDropdown = Array.from(
    document.querySelectorAll(".nav-menu .nav-dropdown")
).find(function (dropdown) {

    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (!toggle) {
        return false;
    }

    const label = toggle.textContent.toLowerCase();

    return label.includes("tentang") || label.includes("about us");
});


// Memberi class khusus dropdown Tentang

if (aboutDropdown) {
    aboutDropdown.classList.add("about-dropdown");
}


// Mengatur klik navbar

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        if (link.classList.contains("dropdown-toggle")) {

            const parentDropdown = link.closest(".nav-dropdown");

            // Dropdown Tentang menggunakan klik
            if (parentDropdown && parentDropdown === aboutDropdown) {

                event.preventDefault();

                const isOpen = parentDropdown.classList.toggle("open");

                link.setAttribute(
                    "aria-expanded",
                    isOpen ? "true" : "false"
                );

                return;
            }

            // Dropdown lainnya tetap menggunakan perilaku sebelumnya
            if (window.innerWidth <= 768 && parentDropdown) {

                event.preventDefault();

                const isOpen = parentDropdown.classList.toggle("open");

                link.setAttribute(
                    "aria-expanded",
                    isOpen ? "true" : "false"
                );
            }

            return;
        }

        // Menutup menu mobile
        if (navMenu) {
            navMenu.classList.remove("active");
        }

        // Menutup dropdown yang terbuka
        document.querySelectorAll(".nav-dropdown.open").forEach(function (dropdown) {

            dropdown.classList.remove("open");

            const toggle = dropdown.querySelector(".dropdown-toggle");

            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }
        });
    });
});


// Menutup dropdown Tentang jika area luar diklik

document.addEventListener("click", function (event) {

    if (
        aboutDropdown &&
        !aboutDropdown.contains(event.target) &&
        aboutDropdown.classList.contains("open")
    ) {

        aboutDropdown.classList.remove("open");

        const toggle = aboutDropdown.querySelector(".dropdown-toggle");

        if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
        }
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
    });
}


// Menutup dropdown bahasa jika area luar diklik

document.addEventListener("click", function (event) {

    if (
        languageButton &&
        languageMenu &&
        !languageButton.contains(event.target) &&
        !languageMenu.contains(event.target)
    ) {
        languageMenu.classList.remove("show");
    }
});


// ==========================================
// 3. MENGGANTI BAHASA WEBSITE
// ==========================================

function changeLanguage(language) {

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

        const text = element.getAttribute(
            "data-" + language + "-placeholder"
        );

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


    // Menyimpan pilihan bahasa

    localStorage.setItem("selectedLanguage", language);


    // Menutup dropdown bahasa

    if (languageMenu) {
        languageMenu.classList.remove("show");
    }
}


// Mengaktifkan tombol pilihan bahasa

languageOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        const language = this.getAttribute("data-language");

        changeLanguage(language);
    });
});


// Mengambil bahasa yang tersimpan

const savedLanguage = localStorage.getItem("selectedLanguage") || "id";

changeLanguage(savedLanguage);


// ==========================================
// 4. FITUR SEARCH
// ==========================================

const searchButton = document.getElementById("searchButton");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");


// Membuka kotak pencarian

if (searchButton && searchBox) {

    searchButton.addEventListener("click", function () {

        searchBox.classList.toggle("show");

        if (
            searchBox.classList.contains("show") &&
            searchInput
        ) {
            searchInput.focus();
        }
    });
}


// Fungsi pencarian

function searchWebsite() {

    if (!searchInput) {
        return;
    }

    const keyword = searchInput.value.toLowerCase().trim();

    if (keyword === "") {
        return;
    }

    const sections = document.querySelectorAll("main section");

    let found = false;

    sections.forEach(function (section) {

        if (
            !found &&
            section.textContent.toLowerCase().includes(keyword)
        ) {

            section.scrollIntoView({
                behavior: "smooth"
            });

            found = true;
        }
    });


    // Jika informasi tidak ditemukan

    if (!found) {

        const language = localStorage.getItem("selectedLanguage");

        if (language === "en") {
            alert("Information not found.");
        } else {
            alert("Informasi tidak ditemukan.");
        }
    }
}


// Pencarian melalui tombol

if (searchSubmit) {
    searchSubmit.addEventListener("click", searchWebsite);
}


// Pencarian melalui tombol Enter

if (searchInput) {

    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchWebsite();
        }
    });
}


// ==========================================
// 5. HERO IMAGE SLIDER
// ==========================================

const heroImages = document.querySelectorAll(".hero-image");

let currentSlide = 0;

if (heroImages.length > 1) {

    setInterval(function () {

        heroImages[currentSlide].classList.remove("active");

        currentSlide++;

        if (currentSlide >= heroImages.length) {
            currentSlide = 0;
        }

        heroImages[currentSlide].classList.add("active");

    }, 5000);
}


// bagian dinda
// ==========================================
// 6. POP-UP DETAIL DESTINASI
// ==========================================

// Data destinasi (ID / EN) dan foto pop-up.
// Untuk menambah destinasi: tambahkan entri di sini dan data-destination yang sama di index.html.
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
            { src: "gambar/komplek makam.jpg", id: "Gerbang kompleks makam", en: "Entrance of the tomb complex" }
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
            { src: "gambar/Raja_Ali_Haji.jpg", id: "Potret Raja Ali Haji", en: "Portrait of Raja Ali Haji", pos: "center 20%" },
            { src: "gambar/komplek makam.jpg", id: "Gerbang kompleks makam", en: "Entrance of the tomb complex" }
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


// Bahasa yang sedang dipakai (sama dengan yang disimpan fitur ganti bahasa)

function getCurrentLanguage() {
    return localStorage.getItem("selectedLanguage") === "en" ? "en" : "id";
}


// Menampilkan foto utama di pop-up

function showModalImage(image, language) {
    modalMainImage.src = encodeURI(image.src);
    modalMainImage.alt = image[language];
    modalMainImage.style.objectFit = "cover";
    modalMainImage.style.objectPosition = image.pos || "center";
    modalMainImage.style.display = "block";
}


// Mengisi isi pop-up sesuai destinasi dan bahasa

function renderDestinationModal(key, language) {

    const data = destinationData[key];

    if (!data) return;

    modalCategory.textContent = data.category[language];
    modalTitle.textContent = data.title[language];
    modalDescription.textContent = data.description[language];
    modalFactsLabel.textContent = modalLabels.factsLabel[language];
    modalClose.setAttribute("aria-label", modalLabels.close[language]);

    modalFacts.innerHTML = "";

    data.facts.forEach(function (fact) {
        const item = document.createElement("li");
        item.textContent = fact[language];
        modalFacts.appendChild(item);
    });

    showModalImage(data.images[0], language);

    // Thumbnail galeri

    modalThumbs.innerHTML = "";
    modalThumbs.classList.toggle("single", data.images.length < 2);

    data.images.forEach(function (image, index) {

        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "modal-thumb" + (index === 0 ? " active" : "");

        const img = document.createElement("img");
        img.src = encodeURI(image.src);
        img.alt = image[language];
        img.style.objectPosition = image.pos || "center";
        thumb.appendChild(img);

        thumb.addEventListener("click", function () {

            showModalImage(image, getCurrentLanguage());

            modalThumbs.querySelectorAll(".modal-thumb").forEach(function (t) {
                t.classList.remove("active");
            });

            thumb.classList.add("active");
        });

        modalThumbs.appendChild(thumb);
    });
}


// Membuka pop-up

function openDestinationModal(key) {

    if (!destinationModal || !destinationData[key]) return;

    lastFocusedElement = document.activeElement;
    activeDestination = key;

    renderDestinationModal(key, getCurrentLanguage());

    destinationModal.classList.add("show");
    destinationModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalClose) {
        modalClose.focus();
    }
}


// Menutup pop-up

function closeDestinationModal() {

    if (!destinationModal) return;

    destinationModal.classList.remove("show");
    destinationModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeDestination = null;

    if (lastFocusedElement && lastFocusedElement.focus) {
        lastFocusedElement.focus();
    }
}


// Kartu dan tombol "Selengkapnya" membuka pop-up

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


// Menutup pop-up melalui tombol X

if (modalClose) {
    modalClose.addEventListener("click", closeDestinationModal);
}


// Menutup pop-up jika area luar diklik

if (destinationModal) {

    destinationModal.addEventListener("click", function (event) {

        if (event.target === destinationModal) {
            closeDestinationModal();
        }
    });
}


// Menutup pop-up dengan tombol Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && activeDestination) {
        closeDestinationModal();
    }
});


// Alt text gambar mengikuti bahasa (kartu destinasi dan foto About)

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

document.querySelectorAll(".language-option").forEach(function (option) {
    option.addEventListener("click", updateImageAlt);
});

// akhir bagian dinda

/* ==========================================
   6B. POP-UP PANDUAN WISATA
========================================== */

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


// Memperbarui judul pop-up berdasarkan card.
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


// Membuka pop-up berdasarkan card yang dipilih.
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

    // Menampilkan isi sesuai card.
    guideModalPanels.forEach(function (panel) {

        panel.classList.toggle(
            "active",
            panel.getAttribute("data-guide-panel") === key
        );

    });

    updateGuideModalHeading();

    // Mengunci scroll halaman.
    previousGuideBodyOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    guideModal.classList.add("show");

    guideModal.setAttribute("aria-hidden", "false");

    if (guideModalClose) {
        guideModalClose.focus();
    }
}


// Menutup pop-up.
function closeGuideModal() {

    if (!guideModal || !activeGuide) {
        return;
    }

    guideModal.classList.remove("show");

    guideModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = previousGuideBodyOverflow;

    activeGuide = null;

    activeGuideCard = null;

    // Mengembalikan fokus ke tombol sebelumnya.
    if (lastGuideFocus) {
        lastGuideFocus.focus();
    }

    lastGuideFocus = null;
}


// Mengaktifkan tombol Selengkapnya.
guideMoreButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        event.stopPropagation();

        const card = button.closest(".simple-card");

        const key = card
            ? card.getAttribute("data-guide")
            : null;

        if (key) {
            openGuideModal(key, button);
        }

    });

});


// Tombol X.
if (guideModalClose) {

    guideModalClose.addEventListener(
        "click",
        closeGuideModal
    );

}


// Menutup ketika area luar diklik.
if (guideModal) {

    guideModal.addEventListener("click", function (event) {

        if (event.target === guideModal) {
            closeGuideModal();
        }

    });

}


// Memperbarui judul ketika bahasa diubah.
languageOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        if (activeGuide) {
            updateGuideModalHeading();
        }

    });

});


// Menutup dengan tombol Escape.
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && activeGuide) {
        closeGuideModal();
    }

});


// ==========================================
// 6C. POP-UP DETAIL BUDAYA DAN TOKOH PENTING
// ==========================================

const budayaButtons = document.querySelectorAll("#budaya .detail-button");

budayaButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (!destinationModal) return;

        const lang = getCurrentLanguage();
        const title = lang === "en"
            ? (button.getAttribute("data-title-en") || button.getAttribute("data-title"))
            : button.getAttribute("data-title");
        const description = lang === "en"
            ? (button.getAttribute("data-description-en") || button.getAttribute("data-description"))
            : button.getAttribute("data-description");

        const card = button.closest(".card");
        const cardImg = card ? card.querySelector("img") : null;

        modalCategory.textContent = lang === "en" ? "Culture & Figure" : "Budaya & Tokoh";
        modalTitle.textContent = title || "";
        modalDescription.textContent = description || "";

        modalFactsLabel.textContent = "";
        modalFacts.innerHTML = "";
        modalThumbs.innerHTML = "";
        modalThumbs.classList.add("single");

        if (cardImg && cardImg.style.display !== "none") {
            modalMainImage.src = cardImg.src;
            modalMainImage.alt = cardImg.alt;
            modalMainImage.style.objectFit = "contain";
            modalMainImage.style.objectPosition = "center";
            modalMainImage.style.display = "block";
        } else {
            modalMainImage.style.display = "none";
        }

        lastFocusedElement = button;
        activeDestination = "budaya";
        destinationModal.classList.add("show");
        destinationModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (modalClose) {
            modalClose.focus();
        }
    });
});


// ==========================================
// 7. POP-UP GALERI
// ==========================================

const galleryItems = document.querySelectorAll(".gallery-item");

const galleryModal = document.getElementById("galleryModal");

const galleryModalImage = document.getElementById("galleryModalImage");

const galleryClose = document.getElementById("galleryClose");


// Ketika foto diklik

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


// Menutup pop-up melalui tombol X

if (galleryClose && galleryModal) {

    galleryClose.addEventListener("click", function () {
        galleryModal.classList.remove("show");
    });
}


// Menutup pop-up ketika area luar foto diklik

if (galleryModal) {

    galleryModal.addEventListener("click", function (event) {

        if (event.target === galleryModal) {
            galleryModal.classList.remove("show");
        }
    });
}


// ==========================================
// 8. MENUTUP MODAL DENGAN TOMBOL ESCAPE
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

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

            aboutDropdown.classList.remove("open");

            const toggle = aboutDropdown.querySelector(".dropdown-toggle");

            if (toggle) {
                toggle.setAttribute("aria-expanded", "false");
            }
        }
    }
});


// ==========================================
// 9. SLIDER GURINDAM 12
// ==========================================

const gurindamTrack = document.getElementById("gurindamTrack");

const gurindamPrev = document.getElementById("gurindamPrev");

const gurindamNext = document.getElementById("gurindamNext");

const gurindamPagination = document.getElementById("gurindamPagination");


if (gurindamTrack && gurindamPrev && gurindamNext) {

    const gurindamCards = gurindamTrack.querySelectorAll(".gurindam-card");

    let gurindamIndex = 0;


    // Menentukan jumlah card yang tampil

    function getVisibleGurindam() {

        if (window.innerWidth <= 480) {
            return 1;
        }

        if (window.innerWidth <= 768) {
            return 2;
        }

        return 3;
    }


    // Memperbarui tampilan slider

    function updateGurindamSlider() {

        if (gurindamCards.length === 0) {
            return;
        }

        const visibleCards = getVisibleGurindam();

        const maxIndex = Math.max(
            0,
            gurindamCards.length - visibleCards
        );


        // Membatasi posisi slider

        if (gurindamIndex > maxIndex) {
            gurindamIndex = maxIndex;
        }


        // Menghitung lebar card

        const cardWidth = gurindamCards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(gurindamTrack).gap
        ) || 0;


        // Menghitung jarak pergeseran

        const moveDistance = (cardWidth + gap) * gurindamIndex;

        gurindamTrack.style.transform =
            `translateX(-${moveDistance}px)`;


        // Mengatur tombol panah

        gurindamPrev.disabled = gurindamIndex === 0;

        gurindamNext.disabled = gurindamIndex === maxIndex;


        // Memperbarui nomor halaman slider

        if (gurindamPagination) {

            const currentNumber = String(
                gurindamIndex + 1
            ).padStart(2, "0");

            const currentElement = gurindamPagination.querySelector(
                ".gurindam-current"
            );

            if (currentElement) {
                currentElement.textContent = currentNumber;
            }
        }
    }


    // Tombol berikutnya

    gurindamNext.addEventListener("click", function () {

        const maxIndex = Math.max(
            0,
            gurindamCards.length - getVisibleGurindam()
        );

        if (gurindamIndex < maxIndex) {

            gurindamIndex++;

            updateGurindamSlider();
        }
    });


    // Tombol sebelumnya

    gurindamPrev.addEventListener("click", function () {

        if (gurindamIndex > 0) {

            gurindamIndex--;

            updateGurindamSlider();
        }
    });


    // Memperbarui slider ketika ukuran layar berubah

    window.addEventListener("resize", updateGurindamSlider);


    // Menjalankan slider pertama kali

    updateGurindamSlider();
}


// ==========================================
// 10. SLIDER EVENT DAN BERITA
// ==========================================

const eventViewport = document.querySelector(".event-news-viewport");
const eventTrack = document.querySelector(".event-news-track");

const eventPrev = document.querySelector(".event-news-prev");
const eventNext = document.querySelector(".event-news-next");

const eventCurrent = document.querySelector(".event-news-current");
const eventTotal = document.querySelector(".event-news-total");


if (eventViewport && eventTrack && eventPrev && eventNext) {

    const eventCards = eventTrack.querySelectorAll(".event-news-card");

    let eventIndex = 0;


    // Menentukan jumlah card yang terlihat

    function getVisibleEventCards() {

        if (window.innerWidth <= 480) {
            return 1;
        }

        if (window.innerWidth <= 768) {
            return 2;
        }

        return 3;
    }


    // Menghitung posisi maksimal

    function getMaxEventIndex() {

        return Math.max(
            0,
            eventCards.length - getVisibleEventCards()
        );
    }


    // Memperbarui tampilan slider

    function updateEventSlider() {

        if (eventCards.length === 0) {
            return;
        }

        const cardWidth = eventCards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(eventTrack).gap
        ) || 0;

        const maxIndex = getMaxEventIndex();

        eventIndex = Math.max(
            0,
            Math.min(eventIndex, maxIndex)
        );

        const moveDistance = (cardWidth + gap) * eventIndex;

        eventTrack.style.transform =
            `translateX(-${moveDistance}px)`;


        // Mengatur tombol panah

        eventPrev.disabled = eventIndex === 0;

        eventNext.disabled = eventIndex >= maxIndex;


        // Memperbarui pagination

        if (eventCurrent) {

            eventCurrent.textContent = String(
                eventIndex + 1
            ).padStart(2, "0");
        }

        if (eventTotal) {

            eventTotal.textContent = String(
                eventCards.length
            ).padStart(2, "0");
        }
    }


    // Tombol panah kanan

    eventNext.addEventListener("click", function () {

        if (eventIndex < getMaxEventIndex()) {

            eventIndex++;

            updateEventSlider();
        }
    });


    // Tombol panah kiri

    eventPrev.addEventListener("click", function () {

        if (eventIndex > 0) {

            eventIndex--;

            updateEventSlider();
        }
    });


    // DRAG MENGGUNAKAN MOUSE

    let isDragging = false;
    let startX = 0;
    let startPosition = 0;


    // Memulai drag

    eventViewport.addEventListener("mousedown", function (event) {

        if (event.button !== 0) {
            return;
        }

        isDragging = true;

        startX = event.clientX;

        const currentTransform = new DOMMatrix(
            getComputedStyle(eventTrack).transform
        );

        startPosition = currentTransform.m41;

        eventTrack.style.transition = "none";

        eventViewport.classList.add("dragging");

    });


    // Menggerakkan slider

    window.addEventListener("mousemove", function (event) {

        if (!isDragging) {
            return;
        }

        const distance = event.clientX - startX;

        const cardWidth = eventCards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(eventTrack).gap
        ) || 0;

        const maxPosition =
            -getMaxEventIndex() * (cardWidth + gap);

        let newPosition = startPosition + distance;

        newPosition = Math.min(
            0,
            Math.max(maxPosition, newPosition)
        );

        eventTrack.style.transform =
            `translateX(${newPosition}px)`;

    });


    // Mengakhiri drag

    window.addEventListener("mouseup", function () {

        if (!isDragging) {
            return;
        }

        isDragging = false;

        eventViewport.classList.remove("dragging");

        eventTrack.style.transition = "transform 0.4s ease";

        const currentTransform = new DOMMatrix(
            getComputedStyle(eventTrack).transform
        );

        const cardWidth = eventCards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(eventTrack).gap
        ) || 0;

        eventIndex = Math.round(
            Math.abs(currentTransform.m41) / (cardWidth + gap)
        );

        updateEventSlider();

    });


    // Mencegah gambar terseret secara bawaan browser

    eventViewport.addEventListener("dragstart", function (event) {
        event.preventDefault();
    });


    // Memperbarui slider ketika ukuran layar berubah

    window.addEventListener("resize", updateEventSlider);


    // Menjalankan slider pertama kali

    updateEventSlider();

}
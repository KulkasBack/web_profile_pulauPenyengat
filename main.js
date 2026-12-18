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


// ==========================================
// 6. POP-UP DETAIL DESTINASI
// ==========================================

const detailButtons = document.querySelectorAll(".detail-button");

const destinationModal = document.getElementById("destinationModal");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalClose = document.getElementById("modalClose");


// Membuka pop-up

detailButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const title = button.getAttribute("data-title");

        const description = button.getAttribute("data-description");

        if (modalTitle) {
            modalTitle.textContent = title;
        }

        if (modalDescription) {
            modalDescription.textContent = description;
        }

        if (destinationModal) {
            destinationModal.classList.add("show");
        }
    });
});


// Menutup pop-up melalui tombol X

if (modalClose && destinationModal) {

    modalClose.addEventListener("click", function () {
        destinationModal.classList.remove("show");
    });
}


// Menutup pop-up jika area luar diklik

if (destinationModal) {

    destinationModal.addEventListener("click", function (event) {

        if (event.target === destinationModal) {
            destinationModal.classList.remove("show");
        }
    });
}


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
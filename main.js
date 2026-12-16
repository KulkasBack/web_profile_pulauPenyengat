
// ==========================================
// 1. MENU HAMBURGER
// ==========================================

const menuToggle = document.querySelector(
    "#menuToggle, .menu-toggle, .hamburger"
);

const navLinks = document.querySelector(".nav-menu");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    // Tutup menu setelah link diklik
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}


// ==========================================
// 2. DROPDOWN BAHASA
// ==========================================

const languageButton = document.getElementById("languageButton");
const languageMenu = document.getElementById("languageMenu");
const currentFlag = document.getElementById("currentFlag");

const languageOptions = document.querySelectorAll(".language-option");


// Membuka dan menutup dropdown bahasa
if (languageButton && languageMenu) {
    languageButton.addEventListener("click", function (event) {
        event.stopPropagation();
        languageMenu.classList.toggle("show");
    });
}


// Menutup dropdown jika klik di luar
document.addEventListener("click", function (event) {
    if (
        languageMenu &&
        languageButton &&
        !languageMenu.contains(event.target) &&
        !languageButton.contains(event.target)
    ) {
        languageMenu.classList.remove("show");
    }
});


// ==========================================
// 3. FUNGSI MENGGANTI BAHASA WEBSITE
// ==========================================

function changeLanguage(language) {

    // Mengambil semua elemen yang memiliki data-id
    const elements = document.querySelectorAll("[data-id]");

    elements.forEach(function (element) {

        const translatedText = element.getAttribute(
            "data-" + language
        );

        // Mengubah teks jika terjemahan tersedia
        if (translatedText !== null) {
            element.textContent = translatedText;
        }

    });


    // Mengganti placeholder input
    const placeholders = document.querySelectorAll(
        "[data-id-placeholder], [data-en-placeholder]"
    );

    placeholders.forEach(function (element) {

        const translatedPlaceholder = element.getAttribute(
            "data-" + language + "-placeholder"
        );

        if (translatedPlaceholder !== null) {
            element.placeholder = translatedPlaceholder;
        }

    });


    // Mengganti atribut title
    const titleElements = document.querySelectorAll(
        "[data-id-title], [data-en-title]"
    );

    titleElements.forEach(function (element) {

        const translatedTitle = element.getAttribute(
            "data-" + language + "-title"
        );

        if (translatedTitle !== null) {
            element.title = translatedTitle;
        }

    });


    // Mengganti bendera sesuai bahasa
    if (currentFlag) {

        if (language === "en") {
            currentFlag.src = "gambar/Flag_of_UK.jpg";
            currentFlag.alt = "United Kingdom Flag";

        } else {
            currentFlag.src = "gambar/Flag_of_Indonesia.png";
            currentFlag.alt = "Indonesian Flag";
        }

    }


    // Menyimpan bahasa yang dipilih
    localStorage.setItem("selectedLanguage", language);


    // Menutup dropdown
    if (languageMenu) {
        languageMenu.classList.remove("show");
    }

}


// Mengaktifkan pilihan bahasa
languageOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        const selectedLanguage = this.dataset.language;

        if (selectedLanguage === "id" || selectedLanguage === "en") {
            changeLanguage(selectedLanguage);
        }

    });

});


// Menggunakan bahasa yang tersimpan ketika halaman dibuka
const savedLanguage = localStorage.getItem("selectedLanguage") || "id";

changeLanguage(savedLanguage);


// ==========================================
// 4. FITUR SEARCH / PENCARIAN
// ==========================================

const searchButton = document.getElementById("searchButton");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");


// Membuka dan menutup kotak pencarian
if (searchButton && searchBox) {

    searchButton.addEventListener("click", function () {
        searchBox.classList.toggle("show");

        if (searchBox.classList.contains("show") && searchInput) {
            searchInput.focus();
        }
    });

}


// Fungsi pencarian website
function searchWebsite() {

    if (!searchInput) return;

    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword === "") return;

    const sections = document.querySelectorAll("main section, body > section");

    let found = false;

    sections.forEach(function (section) {

        const sectionText = section.textContent.toLowerCase();

        if (!found && sectionText.includes(keyword)) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            found = true;

        }

    });

    if (!found) {
       alert(
        localStorage.getItem("selectedLanguage") === "en"
        ? "Information not found."
        : "Informasi tidak ditemukan."
);
    }

}


// Menjalankan pencarian melalui tombol
if (searchSubmit) {
    searchSubmit.addEventListener("click", searchWebsite);
}


// Menjalankan pencarian melalui tombol Enter
if (searchInput) {

    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchWebsite();
        }

    });

}


// ==========================================
// 5. HERO IMAGE SLIDER OTOMATIS
// ==========================================

const heroImages = document.querySelectorAll(".hero-image");

let currentSlide = 0;


// Menjalankan slider jika gambar tersedia
if (heroImages.length > 1) {

    setInterval(function () {

        // Menghilangkan gambar aktif sebelumnya
        heroImages[currentSlide].classList.remove("active");

        // Berpindah ke gambar berikutnya
        currentSlide++;

        // Kembali ke gambar pertama jika sudah di akhir
        if (currentSlide >= heroImages.length) {
            currentSlide = 0;
        }

        // Mengaktifkan gambar berikutnya
        heroImages[currentSlide].classList.add("active");

    }, 5000);

}

// ==========================================
// 6. GALERI PULAU PENYENGAT
// Filter kategori dan pratinjau foto
// ==========================================

(function () {

    const gallery = document.getElementById("galeri");

    if (!gallery) return;

    const galleryFilters =
        gallery.querySelectorAll(".gallery-filter");

    const galleryItems =
        gallery.querySelectorAll("[data-gallery-item]");

    const galleryTotal =
        gallery.querySelector("#galleryTotal");

    const galleryLightbox =
        document.getElementById("galleryLightbox");

    const galleryLightboxImage =
        document.getElementById("galleryLightboxImage");

    const galleryLightboxTitle =
        document.getElementById("galleryLightboxTitle");

    const galleryLightboxCategory =
        document.getElementById("galleryLightboxCategory");

    let lastGalleryTrigger = null;


    // ======================================
    // FILTER FOTO
    // ======================================

    function updateGalleryTotal(total) {

        const language =
            localStorage.getItem("selectedLanguage") || "id";

        if (galleryTotal) {

            galleryTotal.textContent =
                language === "en"
                    ? total + " photos"
                    : total + " foto";

        }

    }


    galleryFilters.forEach(function (filterButton) {

        filterButton.addEventListener("click", function () {

            const selectedCategory = this.dataset.filter;
            let visibleCount = 0;


            // Mengatur tombol yang aktif
            galleryFilters.forEach(function (button) {

                const isActive = button === filterButton;

                button.classList.toggle("is-active", isActive);

                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });


            // Menampilkan foto sesuai kategori
            galleryItems.forEach(function (item) {

                const shouldShow =
                    selectedCategory === "all" ||
                    item.dataset.category === selectedCategory;

                item.hidden = !shouldShow;

                if (shouldShow) {
                    visibleCount++;
                }

            });


            updateGalleryTotal(visibleCount);

        });

    });


    // Jumlah foto awal
    updateGalleryTotal(galleryItems.length);



    // ======================================
    // MEMBUKA FOTO BESAR
    // ======================================

    if (galleryLightbox && galleryLightboxImage) {

        gallery.querySelectorAll("[data-gallery-open]").forEach(
            function (trigger) {

                trigger.addEventListener("click", function () {

                    const thumbnail = this.querySelector("img");

                    if (!thumbnail) return;

                    const language =
                        localStorage.getItem("selectedLanguage") || "id";

                    const titleKey =
                        language === "en" ? "captionEn" : "captionId";

                    const categoryKey =
                        language === "en" ? "categoryEn" : "categoryId";


                    lastGalleryTrigger = this;

                    galleryLightboxImage.src =
                        thumbnail.currentSrc || thumbnail.src;

                    galleryLightboxImage.alt = thumbnail.alt;


                    if (galleryLightboxTitle) {
                        galleryLightboxTitle.textContent =
                            this.dataset[titleKey] || thumbnail.alt;
                    }

                    if (galleryLightboxCategory) {
                        galleryLightboxCategory.textContent =
                            this.dataset[categoryKey] || "";
                    }


                    galleryLightbox.classList.add("is-open");

                    galleryLightbox.setAttribute(
                        "aria-hidden",
                        "false"
                    );

                    document.body.classList.add("gallery-modal-open");


                    const closeButton =
                        galleryLightbox.querySelector(
                            ".gallery-lightbox-close"
                        );

                    if (closeButton) {
                        closeButton.focus();
                    }

                });

            }
        );


        // ==================================
        // MENUTUP FOTO
        // ==================================

        galleryLightbox.querySelectorAll("[data-gallery-close]").forEach(
            function (closeButton) {

                closeButton.addEventListener(
                    "click",
                    closeGalleryLightbox
                );

            }
        );


        // Tutup menggunakan tombol Escape
        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                galleryLightbox.classList.contains("is-open")
            ) {
                closeGalleryLightbox();
            }

        });

    }


    // ======================================
    // FUNGSI TUTUP LIGHTBOX
    // ======================================

    function closeGalleryLightbox() {

        if (!galleryLightbox) return;

        galleryLightbox.classList.remove("is-open");

        galleryLightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove("gallery-modal-open");


        if (lastGalleryTrigger) {
            lastGalleryTrigger.focus();
        }

    }

})();
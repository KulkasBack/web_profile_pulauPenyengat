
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
// 6. GALERI PULAU PENYENGAT (FILTER + LIGHTBOX)
// Dibungkus fungsi agar variabelnya tidak bentrok
// dengan kode di bagian lain.
// ==========================================

(function () {

    const galeri = document.getElementById("galeri");
    if (!galeri) return;

    const filterButtons = galeri.querySelectorAll(".galeri-filter");
    const items = Array.from(galeri.querySelectorAll(".galeri-item"));

    const lightbox = document.getElementById("galeriLightbox");
    const lbImg = document.getElementById("galeriLbImg");
    const lbTitle = document.getElementById("galeriLbTitle");
    const lbDesc = document.getElementById("galeriLbDesc");
    const lbCount = document.getElementById("galeriLbCount");
    const lbClose = document.getElementById("galeriLbClose");
    const lbPrev = document.getElementById("galeriLbPrev");
    const lbNext = document.getElementById("galeriLbNext");

    let activeIndex = 0;       // posisi foto di daftar yang sedang tampil
    let lastTrigger = null;    // tombol foto yang membuka lightbox
    let touchStartX = 0;


    // ---------- FILTER KATEGORI ----------

    function visibleItems() {
        return items.filter(function (item) {
            return !item.hidden;
        });
    }

    function applyFilter(category) {

        items.forEach(function (item) {
            item.hidden = !(
                category === "semua" ||
                item.dataset.category === category
            );
        });

        filterButtons.forEach(function (button) {
            const isActive = button.dataset.filter === category;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            applyFilter(button.dataset.filter);
        });
    });


    // Jika markup lightbox tidak ada, filter tetap jalan dan skrip berhenti di sini
    if (!lightbox || !lbImg || !lbTitle || !lbDesc || !lbCount ||
        !lbClose || !lbPrev || !lbNext) return;


    // ---------- LIGHTBOX ----------

    function isEnglish() {
        return localStorage.getItem("selectedLanguage") === "en";
    }

    function showPhoto(index) {

        const list = visibleItems();
        if (list.length === 0) return;

        // Berputar: setelah foto terakhir kembali ke foto pertama
        activeIndex = (index + list.length) % list.length;

        const item = list[activeIndex];
        const img = item.querySelector("img");
        const title = item.querySelector(".galeri-info h4");
        const desc = item.querySelector(".galeri-info p");

        lbImg.src = img.getAttribute("src");
        lbImg.alt = img.alt;

        // Teks diambil dari kartu, jadi otomatis mengikuti bahasa yang aktif
        lbTitle.textContent = title ? title.textContent : "";
        lbDesc.textContent = desc ? desc.textContent : "";
        lbCount.textContent = (activeIndex + 1) + " / " + list.length;

        // Tombol navigasi disembunyikan jika hanya ada satu foto
        const single = list.length < 2;
        lbPrev.style.display = single ? "none" : "";
        lbNext.style.display = single ? "none" : "";

    }

    function openLightbox(item, trigger) {

        lastTrigger = trigger;

        lbClose.setAttribute("aria-label", isEnglish() ? "Close" : "Tutup");
        lbPrev.setAttribute("aria-label", isEnglish() ? "Previous photo" : "Foto sebelumnya");
        lbNext.setAttribute("aria-label", isEnglish() ? "Next photo" : "Foto berikutnya");

        showPhoto(visibleItems().indexOf(item));

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("galeri-lock");

        lbClose.focus();

    }

    function closeLightbox() {

        if (!lightbox.classList.contains("is-open")) return;

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("galeri-lock");
        lbImg.removeAttribute("src");

        if (lastTrigger) lastTrigger.focus();

    }

    // Klik foto pada grid membuka lightbox
    items.forEach(function (item) {
        const trigger = item.querySelector(".galeri-foto");
        if (!trigger) return;

        trigger.addEventListener("click", function () {
            openLightbox(item, trigger);
        });
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { showPhoto(activeIndex - 1); });
    lbNext.addEventListener("click", function () { showPhoto(activeIndex + 1); });

    // Klik area gelap di luar foto menutup lightbox
    lightbox.addEventListener("click", function (event) {
        if (!event.target.closest("img, figcaption, button")) {
            closeLightbox();
        }
    });

    // Keyboard: Escape = tutup, panah = pindah foto, Tab tetap di dalam lightbox
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeLightbox();

        } else if (event.key === "ArrowLeft") {
            showPhoto(activeIndex - 1);

        } else if (event.key === "ArrowRight") {
            showPhoto(activeIndex + 1);

        } else if (event.key === "Tab") {

            const focusable = Array.from(
                lightbox.querySelectorAll("button")
            ).filter(function (button) {
                return button.style.display !== "none";
            });

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }

        }

    });

    // Geser jari ke kiri / kanan di HP untuk pindah foto
    lightbox.addEventListener("touchstart", function (event) {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener("touchend", function (event) {

        const distance = event.changedTouches[0].clientX - touchStartX;

        if (Math.abs(distance) > 50) {
            showPhoto(distance > 0 ? activeIndex - 1 : activeIndex + 1);
        }

    }, { passive: true });

})();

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

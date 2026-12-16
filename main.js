
// ===================================
// 1. NAVBAR
// ===================================

// Mengambil tombol menu dan daftar navigasi
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Membuka dan menutup menu Navbar
menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

// Menutup menu setelah link dipilih
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });

});


// ===================================
// 2. PILIH BAHASA
// ===================================

// Mengambil elemen pilihan bahasa
const languageButton = document.getElementById("languageButton");
const languageMenu = document.getElementById("languageMenu");
const currentFlag = document.getElementById("currentFlag");
const languageOptions = document.querySelectorAll(".language-option");

// Membuka dan menutup dropdown bahasa
languageButton.addEventListener("click", function() {
    languageMenu.classList.toggle("show");
});

// Mengatur bahasa website
languageOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        // Mengambil bahasa yang dipilih
        const selectedLanguage = option.getAttribute("data-language");

        // Mengganti bendera sesuai bahasa
        if (selectedLanguage === "en") {

            currentFlag.src = "gambar/Flag_of_UK.jpg";
            currentFlag.alt = "Bendera Inggris";

        } else {

            currentFlag.src = "gambar/Flag_of_indonesia.png";
            currentFlag.alt = "Bendera Indonesia";

        }

        // Mengganti seluruh teks yang memiliki data-id
        const translatedElements = document.querySelectorAll("[data-id]");

        translatedElements.forEach(function(element) {

            element.textContent = element.getAttribute("data-" + selectedLanguage);

        });

        // Menutup dropdown setelah bahasa dipilih
        languageMenu.classList.remove("show");

    });

});


// ===================================
// 3. SEARCH
// ===================================

// Mengambil elemen pencarian
const searchButton = document.getElementById("searchButton");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");

// Membuka dan menutup kolom pencarian
searchButton.addEventListener("click", function() {

    searchBox.classList.toggle("show");

    // Langsung fokus ke kolom pencarian
    if (searchBox.classList.contains("show")) {
        searchInput.focus();
    }

});

// Fungsi pencarian informasi
function searchWebsite() {

    // Mengambil kata yang diketik pengguna
    const keyword = searchInput.value.toLowerCase().trim();

    // Mengambil semua section website
    const sections = document.querySelectorAll("main section");

    // Memeriksa apakah kolom pencarian kosong
    if (keyword === "") {
        alert("Silakan masukkan kata yang ingin dicari!");
        return;
    }

    // Mencari kata di dalam setiap section
    for (let section of sections) {

        const content = section.textContent.toLowerCase();

        if (content.includes(keyword)) {

            // Mengarahkan pengguna ke section yang ditemukan
            section.scrollIntoView({
                behavior: "smooth"
            });

            searchBox.classList.remove("show");

            return;
        }

    }

    // Jika informasi tidak ditemukan
    alert("Informasi tidak ditemukan!");

}

// Menjalankan pencarian ketika tombol Cari diklik
searchSubmit.addEventListener("click", searchWebsite);

// Menjalankan pencarian ketika tombol Enter ditekan
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchWebsite();
    }

});


// HERO AUTOMATIC SLIDER

const heroImages = document.querySelectorAll(".hero-image");

let currentSlide = 0;

function changeSlide() {

    // Menyembunyikan gambar sebelumnya
    heroImages[currentSlide].classList.remove("active");

    // Berpindah ke gambar berikutnya
    currentSlide++;

    // Kembali ke gambar pertama jika sudah di akhir
    if (currentSlide >= heroImages.length) {
        currentSlide = 0;
    }

    // Menampilkan gambar berikutnya
    heroImages[currentSlide].classList.add("active");

}

// Mengganti gambar setiap 5 detik
setInterval(changeSlide, 5000);

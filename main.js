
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
// Fitur: filter + jumlah foto, foto acak,
//        lightbox, dan putar otomatis (slideshow).
// Dibungkus fungsi agar variabelnya tidak bentrok
// dengan kode di bagian lain.
// ==========================================

(function () {

    // ---------- 1. AMBIL ELEMEN YANG DIBUTUHKAN ----------

    const galeri = document.getElementById("galeri");
    if (!galeri) return;

    const tombolFilter = galeri.querySelectorAll("[data-filter]");
    const tombolAcak = document.getElementById("galeriAcak");
    const teksStatus = document.getElementById("galeriStatus");
    const semuaFoto = Array.from(galeri.querySelectorAll(".galeri-item"));

    const lightbox = document.getElementById("galeriLightbox");
    const lbGambar = document.getElementById("galeriLbImg");
    const lbJudul = document.getElementById("galeriLbTitle");
    const lbDeskripsi = document.getElementById("galeriLbDesc");
    const lbJumlah = document.getElementById("galeriLbCount");
    const lbTutup = document.getElementById("galeriLbClose");
    const lbSebelumnya = document.getElementById("galeriLbPrev");
    const lbBerikutnya = document.getElementById("galeriLbNext");
    const lbPutar = document.getElementById("galeriLbPlay");

    let posisiAktif = 0;        // nomor foto yang sedang dibuka
    let tombolPembuka = null;   // tombol yang membuka lightbox
    let timerPutar = null;      // penyimpan timer slideshow
    let sentuhAwalX = 0;


    // ---------- 2. FUNGSI BANTU ----------

    function bahasaInggris() {
        return localStorage.getItem("selectedLanguage") === "en";
    }

    // Foto yang sedang tampil (tidak disembunyikan filter)
    function fotoTampil() {
        return semuaFoto.filter(function (foto) {
            return !foto.hidden;
        });
    }


    // ---------- 3. FILTER KATEGORI ----------

    // Mengisi angka jumlah foto di tiap tombol filter
    function hitungJumlah() {
        tombolFilter.forEach(function (tombol) {
            const kategori = tombol.dataset.filter;

            const jumlah = semuaFoto.filter(function (foto) {
                return kategori === "semua" || foto.dataset.category === kategori;
            }).length;

            tombol.querySelector(".galeri-jumlah").textContent = jumlah;
        });
    }

    // Menulis "Menampilkan 7 dari 19 foto"
    function perbaruiStatus() {
        const tampil = fotoTampil().length;
        const total = semuaFoto.length;

        teksStatus.textContent = bahasaInggris()
            ? "Showing " + tampil + " of " + total + " photos"
            : "Menampilkan " + tampil + " dari " + total + " foto";
    }

    function pilihKategori(kategori) {

        // Sembunyikan foto yang bukan kategorinya
        semuaFoto.forEach(function (foto) {
            foto.hidden = !(kategori === "semua" || foto.dataset.category === kategori);
        });

        // Foto yang tampil muncul bergantian (jeda 40 milidetik)
        fotoTampil().forEach(function (foto, nomor) {
            foto.style.animationDelay = (nomor * 40) + "ms";
        });

        // Tandai tombol yang sedang aktif
        tombolFilter.forEach(function (tombol) {
            const aktif = tombol.dataset.filter === kategori;
            tombol.classList.toggle("is-active", aktif);
            tombol.setAttribute("aria-pressed", aktif ? "true" : "false");
        });

        perbaruiStatus();
    }

    tombolFilter.forEach(function (tombol) {
        tombol.addEventListener("click", function () {
            pilihKategori(tombol.dataset.filter);
        });
    });

    // Jalankan sekali saat halaman dibuka
    hitungJumlah();
    perbaruiStatus();

    // Kalimat status ikut berganti saat bahasa website diganti
    document.querySelectorAll(".language-option").forEach(function (tombol) {
        tombol.addEventListener("click", perbaruiStatus);
    });

    // Jika markup lightbox tidak ada, filter tetap jalan dan skrip berhenti di sini
    if (!lightbox || !lbGambar || !lbJudul || !lbDeskripsi || !lbJumlah ||
        !lbTutup || !lbSebelumnya || !lbBerikutnya || !lbPutar) return;


    // ---------- 4. LIGHTBOX ----------

    function tampilkanFoto(nomor) {

        const daftar = fotoTampil();
        if (daftar.length === 0) return;

        // Berputar: setelah foto terakhir kembali ke foto pertama
        posisiAktif = (nomor + daftar.length) % daftar.length;

        const foto = daftar[posisiAktif];
        const gambar = foto.querySelector("img");
        const judul = foto.querySelector(".galeri-info h4");
        const deskripsi = foto.querySelector(".galeri-info p");

        lbGambar.src = gambar.getAttribute("src");
        lbGambar.alt = gambar.alt;

        // Teks diambil dari kartu, jadi otomatis mengikuti bahasa yang aktif
        lbJudul.textContent = judul ? judul.textContent : "";
        lbDeskripsi.textContent = deskripsi ? deskripsi.textContent : "";
        lbJumlah.textContent = (posisiAktif + 1) + " / " + daftar.length;

        // Tombol panah disembunyikan jika hanya ada satu foto
        const sendiri = daftar.length < 2;
        lbSebelumnya.style.display = sendiri ? "none" : "";
        lbBerikutnya.style.display = sendiri ? "none" : "";
        lbPutar.style.display = sendiri ? "none" : "";
    }

    function bukaLightbox(foto, pembuka) {

        tombolPembuka = pembuka;

        const inggris = bahasaInggris();
        lbTutup.setAttribute("aria-label", inggris ? "Close" : "Tutup");
        lbSebelumnya.setAttribute("aria-label", inggris ? "Previous photo" : "Foto sebelumnya");
        lbBerikutnya.setAttribute("aria-label", inggris ? "Next photo" : "Foto berikutnya");
        lbPutar.setAttribute("aria-label", inggris ? "Play slideshow" : "Putar otomatis");

        tampilkanFoto(fotoTampil().indexOf(foto));

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("galeri-lock");

        lbTutup.focus();
    }

    function tutupLightbox() {

        if (!lightbox.classList.contains("is-open")) return;

        hentikanPutar();

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("galeri-lock");
        lbGambar.removeAttribute("src");

        if (tombolPembuka) tombolPembuka.focus();
    }


    // ---------- 5. PUTAR OTOMATIS (SLIDESHOW) ----------

    function hentikanPutar() {
        clearInterval(timerPutar);
        timerPutar = null;
        lbPutar.classList.remove("is-playing");
        lbPutar.innerHTML = "&#9654;&#xFE0E;";      // simbol ▶
    }

    function mulaiPutar() {
        // Pindah ke foto berikutnya setiap 3,5 detik
        timerPutar = setInterval(function () {
            tampilkanFoto(posisiAktif + 1);
        }, 3500);

        lbPutar.classList.add("is-playing");
        lbPutar.innerHTML = "&#10074;&#10074;";     // simbol jeda
    }

    lbPutar.addEventListener("click", function () {
        if (timerPutar) {
            hentikanPutar();
        } else {
            mulaiPutar();
        }
    });


    // ---------- 6. PEMICU (KLIK, TOMBOL, KEYBOARD, GESER) ----------

    // Klik foto pada grid membuka lightbox
    semuaFoto.forEach(function (foto) {
        const tombolFoto = foto.querySelector(".galeri-foto");
        if (!tombolFoto) return;

        tombolFoto.addEventListener("click", function () {
            bukaLightbox(foto, tombolFoto);
        });
    });

    // Tombol "Foto Acak": buka satu foto secara acak dari yang tampil
    if (tombolAcak) {
        tombolAcak.addEventListener("click", function () {
            const daftar = fotoTampil();
            if (daftar.length === 0) return;

            const acak = daftar[Math.floor(Math.random() * daftar.length)];
            bukaLightbox(acak, tombolAcak);
        });
    }

    lbTutup.addEventListener("click", tutupLightbox);
    lbSebelumnya.addEventListener("click", function () { tampilkanFoto(posisiAktif - 1); });
    lbBerikutnya.addEventListener("click", function () { tampilkanFoto(posisiAktif + 1); });

    // Klik area gelap di luar foto menutup lightbox
    lightbox.addEventListener("click", function (event) {
        if (!event.target.closest("img, figcaption, button")) {
            tutupLightbox();
        }
    });

    // Keyboard: Esc = tutup, panah = pindah foto,
    // Tab tetap berputar di dalam lightbox
    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            tutupLightbox();

        } else if (event.key === "ArrowLeft") {
            tampilkanFoto(posisiAktif - 1);

        } else if (event.key === "ArrowRight") {
            tampilkanFoto(posisiAktif + 1);

        } else if (event.key === "Tab") {

            const bisaDifokus = Array.from(
                lightbox.querySelectorAll("button")
            ).filter(function (tombol) {
                return tombol.style.display !== "none";
            });

            const pertama = bisaDifokus[0];
            const terakhir = bisaDifokus[bisaDifokus.length - 1];

            if (event.shiftKey && document.activeElement === pertama) {
                event.preventDefault();
                terakhir.focus();
            } else if (!event.shiftKey && document.activeElement === terakhir) {
                event.preventDefault();
                pertama.focus();
            }
        }
    });

    // Geser jari ke kiri / kanan di HP untuk pindah foto
    lightbox.addEventListener("touchstart", function (event) {
        sentuhAwalX = event.changedTouches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener("touchend", function (event) {

        const jarak = event.changedTouches[0].clientX - sentuhAwalX;

        if (Math.abs(jarak) > 50) {
            tampilkanFoto(jarak > 0 ? posisiAktif - 1 : posisiAktif + 1);
        }
    }, { passive: true });

})();
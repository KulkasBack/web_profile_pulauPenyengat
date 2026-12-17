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
// 6. POP-UP DETAIL DESTINASI BERSEJARAH
// ==========================================

(function () {
    "use strict";

    // ---------- DATA 5 DESTINASI (dua bahasa) ----------
    const SITES = {

        masjid: {
            images: [
                "gambar/masjid penyengat.jpg",
                "gambar/gambar_masjid.jpg"
            ],
            cat:   { id: "Wisata Religi", en: "Religious Tourism" },
            title: { id: "Masjid Raya Sultan Riau", en: "Sultan Riau Grand Mosque" },
            desc: {
                id: [
                    "Masjid Raya Sultan Riau berdiri di tengah Pulau Penyengat dan menjadi bangunan yang paling dikenal di pulau ini. Warna kuning dan hijaunya sudah terlihat dari kejauhan saat perahu mendekati dermaga.",
                    "Masjid ini dibangun pada masa Yang Dipertuan Muda Raja Abdurrahman, tahun 1832. Menurut cerita setempat, perekat dindingnya dicampur putih telur. Jumlah kubah dan menaranya sering dikaitkan dengan 17 rakaat salat wajib dalam sehari."
                ],
                en: [
                    "The Sultan Riau Grand Mosque stands at the heart of Penyengat Island and is its most recognizable building. Its yellow and green colors are visible from afar as boats approach the pier.",
                    "The mosque was built in 1832 during the time of Yang Dipertuan Muda Raja Abdurrahman. According to local stories, egg whites were mixed into the wall mortar. Its number of domes and minarets is often linked to the 17 obligatory prayer units performed each day."
                ]
            },
            facts: [
                { l: { id: "Dibangun",    en: "Built" },
                  v: { id: "1832", en: "1832" } },
                { l: { id: "Pendiri",     en: "Founder" },
                  v: { id: "Yang Dipertuan Muda Raja Abdurrahman", en: "Yang Dipertuan Muda Raja Abdurrahman" } },
                { l: { id: "Ciri khas",   en: "Highlights" },
                  v: { id: "Warna kuning, 13 kubah, 4 menara", en: "Yellow walls, 13 domes, 4 minarets" } }
            ],
            tip: {
                id: "Berpakaian sopan dan lepas alas kaki sebelum masuk. Hormati waktu ibadah saat berkunjung.",
                en: "Dress modestly and remove your shoes before entering. Please respect prayer times during your visit."
            }
        },

        benteng: {
            images: [
                "gambar/meriam.jpg"
            ],
            cat:   { id: "Situs Pertahanan", en: "Defense Site" },
            title: { id: "Benteng Bukit Kursi", en: "Bukit Kursi Fort" },
            desc: {
                id: [
                    "Benteng Bukit Kursi berada di atas bukit yang menghadap perairan di sekitar Pulau Penyengat. Letaknya yang tinggi memberi pandangan luas ke arah laut, sehingga cocok sebagai titik pertahanan.",
                    "Benteng ini dikaitkan dengan masa Raja Haji Fisabilillah pada perlawanan terhadap Belanda sekitar tahun 1782–1784. Sisa dinding dan meriam di lokasi menjadi saksi masa itu."
                ],
                en: [
                    "Bukit Kursi Fort sits on a hill overlooking the waters around Penyengat Island. Its high position offers wide views of the sea, which made it a good defensive point.",
                    "The fort is associated with the era of Raja Haji Fisabilillah and the resistance against the Dutch around 1782–1784. The remaining walls and cannons at the site are reminders of that period."
                ]
            },
            facts: [
                { l: { id: "Masa",        en: "Period" },
                  v: { id: "Sekitar 1782–1784", en: "Around 1782–1784" } },
                { l: { id: "Tokoh",       en: "Figure" },
                  v: { id: "Raja Haji Fisabilillah", en: "Raja Haji Fisabilillah" } },
                { l: { id: "Yang terlihat", en: "What to see" },
                  v: { id: "Sisa dinding benteng dan meriam", en: "Fort walls and cannons" } }
            ],
            tip: {
                id: "Jalur menuju bukit menanjak. Gunakan alas kaki yang nyaman dan bawa air minum.",
                en: "The path up the hill is steep. Wear comfortable footwear and bring drinking water."
            }
        },

        istana: {
            images: [
                "gambar/istana-kantor.jpg"
            ],
            cat:   { id: "Warisan Pemerintahan", en: "Governance Heritage" },
            title: { id: "Istana Kantor", en: "Istana Kantor Palace" },
            desc: {
                id: [
                    "Istana Kantor berkaitan dengan pusat pemerintahan Yang Dipertuan Muda di Pulau Penyengat. Dari sinilah urusan pemerintahan kerajaan dijalankan pada masanya.",
                    "Bangunan ini didirikan sekitar pertengahan abad ke-19 pada masa Yang Dipertuan Muda Raja Ali. Kini bangunan tersebut menjadi bagian dari kawasan cagar budaya Pulau Penyengat."
                ],
                en: [
                    "Istana Kantor is linked to the seat of government of the Yang Dipertuan Muda on Penyengat Island. It was from here that the affairs of the realm were administered in its day.",
                    "The building was erected around the middle of the 19th century during the time of Yang Dipertuan Muda Raja Ali. Today it is part of Penyengat Island's cultural heritage area."
                ]
            },
            facts: [
                { l: { id: "Dibangun",    en: "Built" },
                  v: { id: "Sekitar 1844", en: "Around 1844" } },
                { l: { id: "Masa",        en: "Era" },
                  v: { id: "Yang Dipertuan Muda Raja Ali", en: "Yang Dipertuan Muda Raja Ali" } },
                { l: { id: "Fungsi",      en: "Function" },
                  v: { id: "Kantor pemerintahan", en: "Government office" } }
            ],
            tip: {
                id: "Kunjungi pagi atau sore hari agar tidak terlalu panas dan cahaya untuk foto lebih bagus.",
                en: "Visit in the morning or late afternoon to avoid the heat and get better light for photos."
            }
        },

        balai: {
            images: [
                "gambar/balai adat.webp"
            ],
            cat:   { id: "Budaya Melayu", en: "Malay Culture" },
            title: { id: "Balai Adat", en: "Traditional Malay Hall" },
            desc: {
                id: [
                    "Balai Adat adalah bangunan bergaya rumah panggung Melayu yang dipakai untuk mengenalkan adat dan tradisi setempat, terutama adat pernikahan Melayu.",
                    "Di dalamnya pengunjung dapat melihat perlengkapan adat serta hiasan khas Melayu seperti ukiran dan kain berwarna cerah. Atap bertingkat dan ornamen kayu pada bagian depan menjadi ciri arsitekturnya."
                ],
                en: [
                    "The Balai Adat is a Malay-style stilt house used to introduce local customs and traditions, especially Malay wedding customs.",
                    "Inside, visitors can see ceremonial items and typical Malay decorations such as carvings and brightly colored fabrics. Its tiered roof and wooden ornaments on the front are its architectural highlights."
                ]
            },
            facts: [
                { l: { id: "Gaya",        en: "Style" },
                  v: { id: "Rumah panggung Melayu", en: "Malay stilt house" } },
                { l: { id: "Daya tarik",  en: "Attraction" },
                  v: { id: "Perlengkapan dan hiasan adat", en: "Ceremonial items and decorations" } },
                { l: { id: "Cocok untuk", en: "Best for" },
                  v: { id: "Pengunjung yang ingin mengenal budaya Melayu", en: "Visitors who want to learn about Malay culture" } }
            ],
            tip: {
                id: "Tanyakan kepada penjaga atau pemandu setempat tentang makna perlengkapan adat yang dipamerkan.",
                en: "Ask the caretaker or a local guide about the meaning of the ceremonial items on display."
            }
        },

        makam: {
            images: [
                "gambar/engku putri.JPG",
                "gambar/komplek makam.jpg"
            ],
            cat:   { id: "Situs Ziarah", en: "Pilgrimage Site" },
            title: { id: "Kompleks Makam Engku Putri", en: "Engku Putri Tomb Complex" },
            desc: {
                id: [
                    "Kompleks ini menjadi tempat peristirahatan Engku Putri Raja Hamidah, tokoh perempuan penting Kesultanan Riau-Lingga. Pulau Penyengat diserahkan kepadanya sebagai mas kawin pada tahun 1803.",
                    "Di Pulau Penyengat juga terdapat makam tokoh-tokoh lain dari lingkungan kerajaan dan kalangan sastrawan, seperti Raja Ali Haji. Tempat ini sering dikunjungi peziarah dan wisatawan yang ingin mengenal sejarah Melayu."
                ],
                en: [
                    "This complex is the resting place of Engku Putri Raja Hamidah, an important woman figure of the Riau-Lingga Sultanate. Penyengat Island was given to her as a dowry in 1803.",
                    "Penyengat Island is also home to the graves of other figures from the royal circle and from literary circles, such as Raja Ali Haji. The site is often visited by pilgrims and travelers who want to learn about Malay history."
                ]
            },
            facts: [
                { l: { id: "Tokoh utama", en: "Main figure" },
                  v: { id: "Engku Putri Raja Hamidah", en: "Engku Putri Raja Hamidah" } },
                { l: { id: "Wafat",       en: "Passed away" },
                  v: { id: "1844", en: "1844" } },
                { l: { id: "Kaitan sejarah", en: "Historical link" },
                  v: { id: "Pulau Penyengat sebagai mas kawin (1803)", en: "Penyengat Island as a dowry (1803)" } }
            ],
            tip: {
                id: "Ini adalah tempat ziarah. Jaga ketenangan, berpakaian sopan, dan jangan menginjak atau memanjat makam.",
                en: "This is a pilgrimage site. Keep quiet, dress modestly, and do not step on or climb the graves."
            }
        }
    };


    // ---------- ELEMEN ----------
    const modal       = document.getElementById("destModal");
    if (!modal) return;

    const modalImg    = document.getElementById("destModalImg");
    const modalThumbs = document.getElementById("destModalThumbs");
    const modalTag    = document.getElementById("destModalTag");
    const modalTitle  = document.getElementById("destModalTitle");
    const modalDesc   = document.getElementById("destModalDesc");
    const modalFacts  = document.getElementById("destModalFacts");
    const modalTip    = document.getElementById("destModalTip");
    const closeBtn    = document.getElementById("destModalClose");
    const cards       = document.querySelectorAll(".dest-card");

    let lastTrigger = null;


    // ---------- BAHASA (mengikuti pilihan di navbar) ----------
    function getLang() {
        try {
            return localStorage.getItem("selectedLanguage") === "en" ? "en" : "id";
        } catch (e) {
            return "id";
        }
    }


    // ---------- GAMBAR UTAMA + THUMBNAIL ----------
    function showImage(site, index, lang) {
        modalImg.src = encodeURI(site.images[index]);
        modalImg.alt = site.title[lang];

        modalThumbs.querySelectorAll(".dest-thumb").forEach(function (thumb, i) {
            thumb.classList.toggle("active", i === index);
        });
    }

    function buildThumbs(site, lang) {
        modalThumbs.innerHTML = "";

        if (site.images.length < 2) return;

        site.images.forEach(function (src, i) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "dest-thumb";
            btn.setAttribute(
                "aria-label",
                (lang === "en" ? "Photo " : "Foto ") + (i + 1)
            );

            const img = document.createElement("img");
            img.src = encodeURI(src);
            img.alt = "";
            btn.appendChild(img);

            btn.addEventListener("click", function () {
                showImage(site, i, lang);
            });

            modalThumbs.appendChild(btn);
        });
    }


    // ---------- BUKA MODAL ----------
    function openModal(key, trigger) {

        const site = SITES[key];
        if (!site) return;

        const lang = getLang();
        lastTrigger = trigger || null;

        modalTag.textContent   = site.cat[lang];
        modalTitle.textContent = site.title[lang];
        modalTip.textContent   = site.tip[lang];
        closeBtn.setAttribute("aria-label", lang === "en" ? "Close" : "Tutup");

        // Paragraf deskripsi
        modalDesc.innerHTML = "";
        site.desc[lang].forEach(function (text) {
            const p = document.createElement("p");
            p.textContent = text;
            modalDesc.appendChild(p);
        });

        // Fakta singkat
        modalFacts.innerHTML = "";
        site.facts.forEach(function (fact) {
            const row = document.createElement("div");
            row.className = "dest-fact";

            const label = document.createElement("span");
            label.textContent = fact.l[lang];

            const value = document.createElement("strong");
            value.textContent = fact.v[lang];

            row.appendChild(label);
            row.appendChild(value);
            modalFacts.appendChild(row);
        });

        buildThumbs(site, lang);
        showImage(site, 0, lang);

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        modal.querySelector(".dest-modal-body").scrollTop = 0;
        closeBtn.focus();
    }


    // ---------- TUTUP MODAL ----------
    function closeModal() {

        if (!modal.classList.contains("open")) return;

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lastTrigger) {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }


    // ---------- EVENT ----------

    // Klik atau tekan Enter/Spasi pada kartu
    cards.forEach(function (card) {

        card.addEventListener("click", function () {
            openModal(card.dataset.site, card);
        });

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal(card.dataset.site, card);
            }
        });

    });

    // Tombol close dan klik di luar modal (backdrop)
    modal.querySelectorAll("[data-close]").forEach(function (el) {
        el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", function (event) {

        if (!modal.classList.contains("open")) return;

        // Tombol Escape menutup modal
        if (event.key === "Escape") {
            closeModal();
            return;
        }

        // Fokus tetap berputar di dalam modal
        if (event.key === "Tab") {
            const focusable = modal.querySelectorAll(
                "button:not([disabled])"
            );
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

})();


// ==========================================
// 7. GALERI PULAU PENYENGAT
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
    const tombolAcak   = document.getElementById("galeriAcak");
    const teksStatus   = document.getElementById("galeriStatus");
    const semuaFoto    = Array.from(galeri.querySelectorAll(".galeri-item"));

    const lightbox     = document.getElementById("galeriLightbox");
    const lbGambar     = document.getElementById("galeriLbImg");
    const lbJudul      = document.getElementById("galeriLbTitle");
    const lbDeskripsi  = document.getElementById("galeriLbDesc");
    const lbJumlah     = document.getElementById("galeriLbCount");
    const lbTutup      = document.getElementById("galeriLbClose");
    const lbSebelumnya = document.getElementById("galeriLbPrev");
    const lbBerikutnya = document.getElementById("galeriLbNext");
    const lbPutar      = document.getElementById("galeriLbPlay");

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
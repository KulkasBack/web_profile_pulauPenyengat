/* MENU HP */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });

    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });
    });
}


/* ============================================================
   GALERI PULAU PENYENGAT
   Fitur:
   1. Hitung jumlah foto tiap kategori & perbarui status
   2. Filter kategori + tombol Foto Acak
   3. Lightbox (foto besar, navigasi panah/keyboard, putar otomatis)
   4. Terhubung dengan tombol ganti bahasa ID / EN
   ============================================================ */
(function () {
    const grid = document.getElementById("galeriGrid");
    const filterButtons = document.querySelectorAll(".galeri-filter[data-filter]");
    const randomButton = document.getElementById("galeriAcak");
    const statusText = document.getElementById("galeriStatus");

    const lightbox = document.getElementById("galeriLightbox");
    const lbImg = document.getElementById("galeriLbImg");
    const lbTitle = document.getElementById("galeriLbTitle");
    const lbDesc = document.getElementById("galeriLbDesc");
    const lbCount = document.getElementById("galeriLbCount");
    const lbClose = document.getElementById("galeriLbClose");
    const lbPrev = document.getElementById("galeriLbPrev");
    const lbNext = document.getElementById("galeriLbNext");
    const lbPlay = document.getElementById("galeriLbPlay");

    if (!grid || !lightbox) return;

    const items = Array.from(grid.querySelectorAll(".galeri-item"));
    let currentFilter = "semua";
    let visibleItems = items.slice();
    let currentIndex = 0;
    let lastFocused = null;
    let slideshowTimer = null;

    function getLang() {
        return document.documentElement.lang === "en" ? "en" : "id";
    }

    function getText(el, fallback) {
        if (!el) return fallback || "";
        const lang = getLang();
        return el.getAttribute("data-" + lang) || el.textContent.trim();
    }

    // 1. Hitung jumlah foto tiap kategori dan tampilkan pada tombol filter
    function updateCounts() {
        filterButtons.forEach(function (btn) {
            const filter = btn.getAttribute("data-filter");
            const badge = btn.querySelector(".galeri-jumlah");
            if (!badge) return;

            const count = filter === "semua"
                ? items.length
                : items.filter(function (item) {
                    return item.getAttribute("data-category") === filter;
                }).length;

            badge.textContent = count;
        });
    }

    function getCategoryLabel(filter) {
        const activeBtn = Array.from(filterButtons).find(function (btn) {
            return btn.getAttribute("data-filter") === filter;
        });
        if (!activeBtn) return "";
        const span = activeBtn.querySelector("span");
        return getText(span, filter);
    }

    function updateStatus() {
        if (!statusText) return;
        const lang = getLang();
        const total = visibleItems.length;

        if (currentFilter === "semua") {
            statusText.textContent = lang === "en"
                ? "Showing all " + total + " photos"
                : "Menampilkan seluruh " + total + " foto";
        } else {
            const label = getCategoryLabel(currentFilter);
            statusText.textContent = lang === "en"
                ? "Showing " + total + " photos in \"" + label + "\""
                : "Menampilkan " + total + " foto pada kategori \"" + label + "\"";
        }
    }

    // 2. Saring foto berdasarkan kategori
    function applyFilter(filter) {
        currentFilter = filter;
        visibleItems = [];

        filterButtons.forEach(function (btn) {
            const isMatch = btn.getAttribute("data-filter") === filter;
            btn.classList.toggle("is-active", isMatch);
            btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
        });

        items.forEach(function (item, index) {
            const cat = item.getAttribute("data-category");
            const show = filter === "semua" || cat === filter;
            item.hidden = !show;

            if (show) {
                item.style.animation = "none";
                void item.offsetWidth;
                item.style.animation = "";
                item.style.animationDelay = Math.min(index * 35, 350) + "ms";
                visibleItems.push(item);
            }
        });

        updateStatus();
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            applyFilter(btn.getAttribute("data-filter"));
        });
    });

    // Tombol Foto Acak: buka foto acak dari daftar yang sedang tampil
    if (randomButton) {
        randomButton.addEventListener("click", function () {
            if (!visibleItems.length) return;
            const randomIndex = Math.floor(Math.random() * visibleItems.length);
            openLightbox(randomIndex, visibleItems[randomIndex].querySelector(".galeri-foto"));
        });
    }

    // 3. Lightbox
    function renderLightbox() {
        const item = visibleItems[currentIndex];
        if (!item) return;

        const img = item.querySelector("img");
        const titleEl = item.querySelector(".galeri-info h4");
        const descEl = item.querySelector(".galeri-info p");

        if (img) {
            lbImg.src = img.currentSrc || img.src;
            lbImg.alt = img.alt || "";
        }

        lbTitle.textContent = getText(titleEl, img ? img.alt : "");
        lbDesc.textContent = getText(descEl, "");
        lbCount.textContent = (currentIndex + 1) + " / " + visibleItems.length;
    }

    function openLightbox(index, triggerEl) {
        if (!visibleItems.length) return;
        currentIndex = (index + visibleItems.length) % visibleItems.length;
        lastFocused = triggerEl || document.activeElement;

        renderLightbox();
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("galeri-lock");

        if (lbClose) lbClose.focus();
    }

    function stopSlideshow() {
        if (slideshowTimer) {
            clearInterval(slideshowTimer);
            slideshowTimer = null;
        }
        if (lbPlay) {
            lbPlay.classList.remove("is-playing");
            lbPlay.innerHTML = "&#9654;&#xFE0E;";
        }
    }

    function toggleSlideshow() {
        if (slideshowTimer) {
            stopSlideshow();
        } else {
            if (lbPlay) {
                lbPlay.classList.add("is-playing");
                lbPlay.innerHTML = "&#10074;&#10074;";
            }
            slideshowTimer = setInterval(function () {
                showNext();
            }, 3000);
        }
    }

    function closeLightbox() {
        stopSlideshow();
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("galeri-lock");

        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
            lastFocused = null;
        }
    }

    function showPrev() {
        if (!visibleItems.length) return;
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        renderLightbox();
    }

    function showNext() {
        if (!visibleItems.length) return;
        currentIndex = (currentIndex + 1) % visibleItems.length;
        renderLightbox();
    }

    items.forEach(function (item) {
        const btn = item.querySelector(".galeri-foto");
        if (!btn) return;
        btn.addEventListener("click", function () {
            const idx = visibleItems.indexOf(item);
            openLightbox(idx >= 0 ? idx : 0, btn);
        });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", showPrev);
    if (lbNext) lbNext.addEventListener("click", showNext);
    if (lbPlay) lbPlay.addEventListener("click", toggleSlideshow);

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") showPrev();
        else if (e.key === "ArrowRight") showNext();
    });

    // Perbarui teks lightbox & status saat bahasa diganti
    window.addEventListener("languagechange", function () {
        updateStatus();
        if (lightbox.classList.contains("is-open")) {
            renderLightbox();
        }
    });

    // Inisialisasi awal
    updateCounts();
    applyFilter("semua");
})();


/* ============================================================
   FITUR PENCARIAN (SEARCH)
   ============================================================ */
const searchButton = document.getElementById("searchButton");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");
const searchSubmit = document.getElementById("searchSubmit");

if (searchButton && searchBox) {
    searchButton.addEventListener("click", function (e) {
        e.stopPropagation();
        searchBox.classList.toggle("show");
        if (searchBox.classList.contains("show") && searchInput) {
            searchInput.focus();
        }
    });

    searchBox.addEventListener("click", function (e) {
        e.stopPropagation();
    });
}

function jalankanPencarian() {
    if (!searchInput) return;
    const kataKunci = searchInput.value.trim().toLowerCase();
    const lang = document.documentElement.lang === "en" ? "en" : "id";

    if (!kataKunci) {
        alert(lang === "en"
            ? "Please enter a keyword first."
            : "Silakan masukkan kata kunci terlebih dahulu.");
        return;
    }

    const targets = document.querySelectorAll("main section, main article");
    let ditemukan = null;

    for (const el of targets) {
        const teks = el.innerText.toLowerCase();
        if (teks.includes(kataKunci)) {
            ditemukan = el;
            break;
        }
    }

    if (ditemukan) {
        ditemukan.scrollIntoView({ behavior: "smooth", block: "center" });
        if (searchBox) searchBox.classList.remove("show");
    } else {
        alert(lang === "en"
            ? 'No results found for "' + searchInput.value + '".'
            : 'Tidak ditemukan hasil untuk "' + searchInput.value + '".');
    }
}

if (searchSubmit) {
    searchSubmit.addEventListener("click", jalankanPencarian);
}

if (searchInput) {
    searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            jalankanPencarian();
        }
    });
}


/* ============================================================
   FITUR GANTI BAHASA (INDONESIA / ENGLISH)
   ============================================================ */
const languageButton = document.getElementById("languageButton");
const languageMenu = document.getElementById("languageMenu");
const languageOptions = document.querySelectorAll(".language-option");
const currentFlag = document.getElementById("currentFlag");

if (languageButton && languageMenu) {
    languageButton.addEventListener("click", function (e) {
        e.stopPropagation();
        languageMenu.classList.toggle("show");
    });
}

document.addEventListener("click", function () {
    if (languageMenu) languageMenu.classList.remove("show");
    if (searchBox) searchBox.classList.remove("show");
});

function gantiBahasa(bahasa) {
    document.documentElement.lang = bahasa;

    const elemenTerjemahan = document.querySelectorAll("[data-id][data-en]");
    elemenTerjemahan.forEach(function (elemen) {
        const teks = elemen.getAttribute("data-" + bahasa);
        if (teks) {
            elemen.textContent = teks;
        }
    });

    if (searchInput) {
        const placeholder = searchInput.getAttribute("data-" + bahasa + "-placeholder");
        if (placeholder) {
            searchInput.placeholder = placeholder;
        }
    }

    if (currentFlag) {
        if (bahasa === "en") {
            currentFlag.src = "gambar/Flag_of_UK.jpg";
            currentFlag.alt = "British Flag";
        } else {
            currentFlag.src = "gambar/Flag_of_Indonesia.png";
            currentFlag.alt = "Bendera Indonesia";
        }
    }

    if (languageMenu) languageMenu.classList.remove("show");

    window.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: bahasa } }));
}

languageOptions.forEach(function (option) {
    option.addEventListener("click", function () {
        const bahasaDipilih = this.getAttribute("data-language");
        gantiBahasa(bahasaDipilih);
    });
});


/* ============================================================
   HERO SLIDER OTOMATIS
   ============================================================ */
const heroImages = document.querySelectorAll(".hero-image");
let currentHeroIndex = 0;

if (heroImages.length > 1) {
    setInterval(function () {
        heroImages[currentHeroIndex].classList.remove("active");
        currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
        heroImages[currentHeroIndex].classList.add("active");
    }, 4500);
}


/* ============================================================
   POP-UP / MODAL DESTINASI BERSEJARAH
   ============================================================ */
(function () {
    const DESTINATIONS = {
        masjid: {
            tag: {
                id: "Wisata Religi",
                en: "Religious Tourism"
            },
            title: {
                id: "Masjid Raya Sultan Riau",
                en: "Sultan Riau Grand Mosque"
            },
            desc: {
                id: [
                    "Masjid ikonik di Pulau Penyengat yang mulai dibangun pada masa Yang Dipertuan Muda Raja Abdurrahman (sekitar 1832) dan disempurnakan pada masa Yang Dipertuan Muda Raja Ali.",
                    "Dikenal dengan perpaduan warna kuning dan hijau khas Melayu, 13 kubah, serta 4 menara. Di bagian dalamnya terdapat tiang-tiang utama yang menopang struktur bangunan serta suasana tenang yang menjadi pusat wisata religi."
                ],
                en: [
                    "An iconic mosque on Penyengat Island begun during Yang Dipertuan Muda Raja Abdurrahman's era (around 1832) and completed under Yang Dipertuan Muda Raja Ali.",
                    "Recognizable by its Malay yellow-and-green palette, 13 domes, and 4 minarets, with prominent columns supporting the interior and a serene setting that anchors religious tourism."
                ]
            },
            facts: [
                {
                    label: { id: "Dibangun", en: "Built" },
                    value: { id: "Mulai ~1832", en: "From ~1832" }
                },
                {
                    label: { id: "Tokoh Terkait", en: "Key Figures" },
                    value: { id: "Raja Abdurrahman & Raja Ali", en: "Raja Abdurrahman & Raja Ali" }
                },
                {
                    label: { id: "Ciri Khas", en: "Highlights" },
                    value: { id: "Warna kuning-hijau, 13 kubah, 4 menara", en: "Yellow-green palette, 13 domes, 4 minarets" }
                }
            ],
            tip: {
                id: "Kenakan pakaian yang sopan dan rapi, serta sesuaikan waktu kunjungan di luar jam ibadah salat agar dapat mengamati arsitektur dengan nyaman.",
                en: "Dress modestly and neatly, and plan your visit outside prayer times so you can explore the architecture comfortably."
            },
            photos: [
                { src: "gambar/gambar_masjid.jpg", alt: "Masjid Raya Sultan Riau tampak depan" },
                { src: "gambar/masjid%20penyengat.jpg", alt: "Kompleks Masjid Raya Sultan Riau dari udara" }
            ]
        },
        benteng: {
            tag: {
                id: "Situs Pertahanan",
                en: "Defense Site"
            },
            title: {
                id: "Benteng Bukit Kursi",
                en: "Bukit Kursi Fort"
            },
            desc: {
                id: [
                    "Situs pertahanan di atas perbukitan Pulau Penyengat yang menghadap ke arah perairan sekitar, berkaitan dengan masa pertahanan pada era Raja Haji Fisabilillah (sekitar 1782–1784).",
                    "Di kawasan ini masih dapat dijumpai sisa struktur dinding pertahanan dan meriam kuno yang mengingatkan pada peran strategis Pulau Penyengat dalam menjaga kawasan Riau."
                ],
                en: [
                    "A hilltop defense site on Penyengat Island overlooking the surrounding waters, linked to the defense period under Raja Haji Fisabilillah (around 1782–1784).",
                    "Remains of defensive walls and old cannons can still be seen here, reflecting Penyengat Island's strategic role in safeguarding the Riau area."
                ]
            },
            facts: [
                {
                    label: { id: "Periode", en: "Period" },
                    value: { id: "Sekitar 1782–1784", en: "Around 1782–1784" }
                },
                {
                    label: { id: "Tokoh Terkait", en: "Key Figure" },
                    value: { id: "Raja Haji Fisabilillah", en: "Raja Haji Fisabilillah" }
                },
                {
                    label: { id: "Ciri Khas", en: "Highlights" },
                    value: { id: "Lokasi perbukitan & meriam tua", en: "Hilltop setting & old cannons" }
                }
            ],
            tip: {
                id: "Gunakan alas kaki yang nyaman untuk berjalan menanjak dan berhati-hatilah di area sekitar sisa struktur dan meriam.",
                en: "Wear comfortable walking shoes for the uphill path and take care around the remaining structures and cannons."
            },
            photos: [
                { src: "gambar/meriam.jpg", alt: "Meriam di Benteng Bukit Kursi" },
                { src: "gambar/situs.JPG", alt: "Situs bersejarah di Pulau Penyengat" }
            ]
        },
        istana: {
            tag: {
                id: "Warisan Pemerintahan",
                en: "Governance Heritage"
            },
            title: {
                id: "Istana Kantor",
                en: "Istana Kantor Palace"
            },
            desc: {
                id: [
                    "Bangunan bersejarah yang berkaitan dengan pusat pemerintahan Yang Dipertuan Muda Raja Ali (sekitar tahun 1844) di Pulau Penyengat.",
                    "Dikenal dengan fasad bercat kuning, detail lengkungan, dan jendela bulat yang mencerminkan jejak arsitektur masa Kesultanan Riau-Lingga."
                ],
                en: [
                    "A historic building connected to the seat of government of Yang Dipertuan Muda Raja Ali (around 1844) on Penyengat Island.",
                    "Known for its yellow facade, arched details, and round windows reflecting architectural traces from the Riau-Lingga Sultanate era."
                ]
            },
            facts: [
                {
                    label: { id: "Tahun", en: "Year" },
                    value: { id: "Sekitar 1844", en: "Around 1844" }
                },
                {
                    label: { id: "Tokoh Terkait", en: "Key Figure" },
                    value: { id: "Yang Dipertuan Muda Raja Ali", en: "Yang Dipertuan Muda Raja Ali" }
                },
                {
                    label: { id: "Ciri Khas", en: "Highlights" },
                    value: { id: "Fasad kuning & jendela bulat", en: "Yellow facade & round windows" }
                }
            ],
            tip: {
                id: "Datanglah pada pagi atau sore hari agar cahaya matahari lebih lembut saat memotret bangunan dan halaman sekitarnya.",
                en: "Visit in the morning or late afternoon for softer light when photographing the building and surrounding grounds."
            },
            photos: [
                { src: "gambar/istana-kantor.jpg", alt: "Istana Kantor" },
                { src: "gambar/istana%20kantor.webp", alt: "Bangunan Istana Kantor berwarna kuning" },
                { src: "gambar/kantor.jpg", alt: "Sisi lain Istana Kantor" }
            ]
        },
        balai: {
            tag: {
                id: "Budaya Melayu",
                en: "Malay Culture"
            },
            title: {
                id: "Balai Adat",
                en: "Traditional Malay Hall"
            },
            desc: {
                id: [
                    "Bangunan bergaya rumah panggung Melayu dengan atap bertingkat dan sentuhan ukiran tradisional yang menjadi ruang pengenalan adat istiadat masyarakat setempat.",
                    "Di sini pengunjung dapat mengenal berbagai unsur budaya Melayu, seperti pelaminan dan perlengkapan adat pernikahan Melayu serta nuansa arsitektur tradisional."
                ],
                en: [
                    "A Malay stilt-style building featuring tiered roofs and traditional carvings that serves as a space to introduce local customs.",
                    "Visitors can explore elements of Malay culture here, including traditional wedding settings, ceremonial items, and classic architectural details."
                ]
            },
            facts: [
                {
                    label: { id: "Gaya Bangunan", en: "Style" },
                    value: { id: "Rumah panggung Melayu", en: "Malay stilt architecture" }
                },
                {
                    label: { id: "Fokus Budaya", en: "Cultural Focus" },
                    value: { id: "Adat pernikahan & ukiran Melayu", en: "Malay weddings & carvings" }
                },
                {
                    label: { id: "Lokasi", en: "Location" },
                    value: { id: "Pulau Penyengat", en: "Penyengat Island" }
                }
            ],
            tip: {
                id: "Jaga kebersihan ruangan dan ikuti aturan kunjungan apabila terdapat kegiatan adat atau pameran yang sedang berlangsung.",
                en: "Keep the space clean and follow visiting guidelines if any customary events or exhibitions are taking place."
            },
            photos: [
                { src: "gambar/balai%20adat.webp", alt: "Balai Adat Pulau Penyengat" }
            ]
        },
        makam: {
            tag: {
                id: "Situs Ziarah",
                en: "Pilgrimage Site"
            },
            title: {
                id: "Kompleks Makam Engku Putri",
                en: "Engku Putri Tomb Complex"
            },
            desc: {
                id: [
                    "Kompleks pemakaman bersejarah tempat peristirahatan Engku Putri Raja Hamidah, yang menerima Pulau Penyengat sebagai mas kawin pada tahun 1803.",
                    "Kawasan ini juga memuat makam sejumlah tokoh kerajaan, bangsawan, dan sastrawan penting dalam sejarah Melayu, termasuk Raja Ali Haji."
                ],
                en: [
                    "A historic burial complex where Engku Putri Raja Hamidah—who received Penyengat Island as a dowry in 1803—is laid to rest.",
                    "The site also includes the graves of royal figures, nobles, and key Malay literary figures, including Raja Ali Haji."
                ]
            },
            facts: [
                {
                    label: { id: "Tonggak Sejarah", en: "Milestone" },
                    value: { id: "Mas kawin 1803", en: "1803 dowry" }
                },
                {
                    label: { id: "Tokoh Terkait", en: "Key Figures" },
                    value: { id: "Engku Putri Raja Hamidah & Raja Ali Haji", en: "Engku Putri Raja Hamidah & Raja Ali Haji" }
                },
                {
                    label: { id: "Jenis Situs", en: "Site Type" },
                    value: { id: "Kompleks makam bersejarah", en: "Historic tomb complex" }
                }
            ],
            tip: {
                id: "Jaga ketenangan dan kesopanan selama berziarah, serta hormati peziarah lain yang berada di dalam kompleks makam.",
                en: "Maintain a quiet and respectful attitude while visiting, and be mindful of other visitors in the complex."
            },
            photos: [
                { src: "gambar/engku%20putri.JPG", alt: "Makam Engku Putri Raja Hamidah" },
                { src: "gambar/komplek%20makam.jpg", alt: "Gerbang Kompleks Makam" }
            ]
        }
    };

    const modal = document.getElementById("destModal");
    const modalImg = document.getElementById("destModalImg");
    const modalThumbs = document.getElementById("destModalThumbs");
    const modalTag = document.getElementById("destModalTag");
    const modalTitle = document.getElementById("destModalTitle");
    const modalDesc = document.getElementById("destModalDesc");
    const modalFacts = document.getElementById("destModalFacts");
    const modalTip = document.getElementById("destModalTip");
    const modalClose = document.getElementById("destModalClose");
    const cards = document.querySelectorAll(".dest-card[data-site]");

    if (!modal || !cards.length) return;

    let activeSiteKey = null;
    let lastFocusedCard = null;

    function getLang() {
        return document.documentElement.lang === "en" ? "en" : "id";
    }

    function setPhoto(photo) {
        if (!modalImg || !photo) return;
        modalImg.src = photo.src;
        modalImg.alt = photo.alt;
    }

    function renderModal(siteKey, photoIndex) {
        const data = DESTINATIONS[siteKey];
        if (!data) return;

        const lang = getLang();
        const safePhotoIdx = typeof photoIndex === "number" ? photoIndex : 0;
        const chosenPhoto = data.photos[safePhotoIdx] || data.photos[0];

        if (modalTag) modalTag.textContent = data.tag[lang] || data.tag.id;
        if (modalTitle) modalTitle.textContent = data.title[lang] || data.title.id;

        if (modalDesc) {
            modalDesc.innerHTML = "";
            const paragraphs = data.desc[lang] || data.desc.id;
            paragraphs.forEach(function (text) {
                const p = document.createElement("p");
                p.textContent = text;
                modalDesc.appendChild(p);
            });
        }

        if (modalFacts) {
            modalFacts.innerHTML = "";
            data.facts.forEach(function (fact) {
                const row = document.createElement("div");
                row.className = "dest-fact";

                const span = document.createElement("span");
                span.textContent = fact.label[lang] || fact.label.id;

                const strong = document.createElement("strong");
                strong.textContent = fact.value[lang] || fact.value.id;

                row.appendChild(span);
                row.appendChild(strong);
                modalFacts.appendChild(row);
            });
        }

        if (modalTip) {
            modalTip.textContent = data.tip[lang] || data.tip.id;
        }

        setPhoto(chosenPhoto);

        if (modalThumbs) {
            modalThumbs.innerHTML = "";
            if (data.photos.length > 1) {
                data.photos.forEach(function (photo, idx) {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "dest-thumb" + (idx === safePhotoIdx ? " active" : "");
                    btn.setAttribute("aria-label", photo.alt);

                    const thumbImg = document.createElement("img");
                    thumbImg.src = photo.src;
                    thumbImg.alt = photo.alt;

                    btn.appendChild(thumbImg);
                    btn.addEventListener("click", function () {
                        setPhoto(photo);
                        modalThumbs.querySelectorAll(".dest-thumb").forEach(function (t, i) {
                            t.classList.toggle("active", i === idx);
                        });
                    });

                    modalThumbs.appendChild(btn);
                });
            }
        }
    }

    function openModal(siteKey, triggerEl) {
        if (!DESTINATIONS[siteKey]) return;
        activeSiteKey = siteKey;
        lastFocusedCard = triggerEl || document.activeElement;

        renderModal(siteKey, 0);
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.documentElement.classList.add("galeri-lock");

        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("galeri-lock");
        activeSiteKey = null;

        if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
            lastFocusedCard.focus();
            lastFocusedCard = null;
        }
    }

    cards.forEach(function (card) {
        const siteKey = card.getAttribute("data-site");

        card.addEventListener("click", function () {
            openModal(siteKey, card);
        });

        card.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(siteKey, card);
            }
        });
    });

    modal.addEventListener("click", function (e) {
        if (e.target && e.target.hasAttribute("data-close")) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });

    window.addEventListener("languagechange", function () {
        if (modal.classList.contains("open") && activeSiteKey) {
            renderModal(activeSiteKey, 0);
        }
    });
})();
// Pasang SEBELUM main.js
(() => {
const EN = {
  "tugu-bahasa.jpeg": [
    "NEWS",
    "National Language Monument",
    "Amid the ripples of the blue sea that separates Tanjungpinang from Penyengat Island lies a priceless legacy of civilization. This small island, nicknamed 'Inderasakti', is more than a patch of land in the middle of the strait. It is where the roots of the Indonesian language grew and flourished, and where Malay men of letters created great works that became the foundation of the unifying language of 270 million people. Now a historic monument is set to stand there, the National Language Monument, as lasting recognition of Penyengat Island's major role in the long journey of Indonesia's culture and language.",
    "National Language Monument"
  ],
  "deram-deram.jpg": [
    "LOCAL FOOD",
    "Signature Snack of Penyengat Island",
    "According to the Encyclopedia of Indonesian Traditional Food (Sumatra), kue deram-deram is a traditional snack from the Riau Islands, particularly Penyengat Island. It is a treat that local people can enjoy every day.",
    "Deram-deram, a traditional snack"
  ],
  "festival-penyengat-1.jpg": [
    "EVENTS, ACTIVITIES",
    "Penyengat Island's Annual Community Festival",
    "The Penyengat Heritage Festival (or Penyengat Heritage) is a flagship annual cultural event on Penyengat Island, Tanjungpinang City, initiated by the Riau Islands Provincial Government through its Tourism Office. The festival is designed to preserve the heritage of Malay civilization while promoting sustainable tourism in this cultural heritage area.",
    "Penyengat Heritage Festival"
  ],
  "berita-penyengat-1.jpg": [
    "NEWS",
    "Governor's Visit to Penyengat Island",
    "Tanjungpinang — The Governor of the Riau Islands (Kepri), Ansar Ahmad, continues to step up efforts to develop and preserve Penyengat Island in Tanjungpinang City as a destination for historical and religious tourism, as well as an Asian-class center of Malay cultural villages. In collaboration with the central government and local communities, several strategic measures are under way, including building the National Language Museum and Monument in the Bukit Nibung area, revitalizing roads and historical sites, renewing the fleet of traditional boats (pompong), and strengthening the digitalization of micro, small and medium enterprises (MSMEs) to improve visitor comfort and boost the local economy.",
    "Governor visiting Penyengat Island"
  ],
  "festival-penyengat-2.jpg": [
    "COMPETITION",
    "Tanjungpinang–Penyengat Swimming Event",
    "The waters of Tanjungpinang once again become an arena for water sports through an open water swimming event that challenges swimmers to cross the strait from the Tugu Sirih area at Gurindam 12 to Penyengat Island. Often held as part of official programs such as the Kepri Navy Open Swimming Competition, or as joint training with the Kepri Open Water Swimming Community (ROW), it offers two main routes: 1,500 meters one way and 3,000 meters round trip. Besides developing local swimmers and promoting marine tourism in the Riau Islands, this inter-island event demands great physical endurance and strict safety escorts at sea to keep all participants safe as they take on the strait's currents.",
    "Open water swimming to Penyengat Island"
  ],
  "lomba-gasing.jpg": [
    "NEWS, CULTURE",
    "Malay Cultural Heritage",
    "The traditional game of gasing (spinning tops) continues to be preserved as an important part of Malay cultural identity and a tourist attraction on Penyengat Island, Tanjungpinang. Through prestigious events such as the International Gasing Festival at the Penyengat Heritage Fest, as well as regular practice in local schools, the tradition brings together gasing enthusiasts from Indonesia and abroad. These preservation efforts, rich in Malay custom, not only sustain Penyengat Island as a living cultural heritage destination but also support the local MSMEs around the competition arena.",
    "Spinning top competition"
  ],
  "festival-penyengat-3.jpg": [
    "EVENTS, TOURISM",
    "Dragon Boat Race Festival",
    "Maritime tradition once again fills the waters from Tanjungpinang to the strait toward Penyengat Island with the annual Dragon Boat Race off Pelantar III. Held together with the Sea Safety Prayer ritual, the race features teams of paddlers competing to the beat of drums before thousands of spectators watching from the pier and from pompong boats. Besides being a leading sport tourism attraction in the Riau Islands, the festival strengthens cultural harmony and supports local MSMEs and boat transport services.",
    "Dragon boat race"
  ],
  "lancang-kuning.webp": [
    "NEWS",
    "The Legend of the Lancang Kuning Ship",
    "The Lancang Kuning (Yellow Ship) endures as a symbol of the dignity and maritime glory of the Malay people of the Riau Islands. In local history and folklore, this golden-yellow royal sailing ship of the sultan served as the kingdom's command vessel and as guardian of its waters against pirates. The heroic tales of its voyages pass down a philosophy of wise leadership and continue to be preserved as an icon of cultural identity and an attraction for Malay historical tourism.",
    "Lancang Kuning ship"
  ]
};

const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const set = (el, en, id) => {
  if (!el) return;
  el.dataset.id = id || el.textContent.trim().replace(/\s+/g, " ");
  el.dataset.en = en;
  if (id) el.textContent = id;
};
const list = (selector, texts) => $$(selector).forEach((el, i) => set(el, texts[i]));

// Galeri, Gurindam, Event, Footer
list("#galeri .section-title p, #galeri .section-title h2",
  ["DOCUMENTATION", "Penyengat Island Gallery", "Photos of the scenery, buildings and activities on Penyengat Island."]);
list("#gurindam .section-title > *",
  ["MALAY LITERARY HERITAGE", "Gurindam Dua Belas", "A work by Raja Ali Haji in twelve articles, offering guidance on the values of life."]);
list(".gurindam-intro-content > *",
  ["MALAY LITERARY WORK", "Gurindam Dua Belas", "Gurindam Dua Belas is a literary work by Raja Ali Haji containing advice on religion, life, morals and human conduct. It consists of twelve articles and is one of the Malay literary legacies from Penyengat Island."]);
list("#event .section-title > *",
  ["AGENDA & LATEST NEWS", "Events and News", "Discover activities, celebrations, news and articles about the history, culture and tourism of Penyengat Island."]);
list(".footer h3, .footer p:not(.copyright)",
  ["Penyengat Island", "An information website about the history, culture and tourism of Penyengat Island."]);

// Gurindam: [judul, terjemahan, perbaikan teks Indonesia]
const G = [
 ["First", "Whoever does not hold to religion can never be counted as a person of name."],
 ["Second", "Whoever knows what has been mentioned will know the meaning of fear (of God).", "Barang siapa mengenal yang tersebut, tahulah ia makna takut."],
 ["Third", "When the eyes are guarded, desires are few. When the ears are guarded, evil talk does not come near."],
 ["Fourth", "The heart is the kingdom within the body; if it is unjust, all the limbs collapse.", "Hati kerajaan di dalam tubuh, jikalau zalim segala anggota pun roboh."],
 ["Fifth", "To know a person of noble birth, look at their character and language."],
 ["Sixth", "Seek a friend who can be a remedy for you.", "Cahari olehmu akan sahabat, yang boleh dijadikan obat."],
 ["Seventh", "Where there is much talk, there lies the way in for lies."],
 ["Eighth", "One who betrays himself will all the more betray others."],
 ["Ninth", "One who knows a deed is wrong yet does it is no human but a devil.", "Tahu pekerjaan tak baik, tetapi dikerjakan, bukannya manusia yaituiah syaitan."],
 ["Tenth", "Do not defy your father, so that God is not angered. Honour your mother, so that you may be safe."],
 ["Eleventh", "Be of service to your own people.", "Hendaklah berjasa kepada yang sebangsa."],
 ["Twelfth", "A king who consults his ministers is like a garden fenced with thorns.", "Raja mufakat dengan menteri, seperti kebun berpagarkan duri."]
];
$$(".gurindam-card").forEach((card, i) => {
  const [name, en, fix] = G[i];
  set(card.querySelector(".gurindam-number"), "ARTICLE " + String(i + 1).padStart(2, "0"));
  set(card.querySelector("h3"), name + " Article");
  set(card.querySelector("p"), en, fix);
});

// Kartu Event & Berita
const cards = $$(".event-news-card").map(card => {
  const t = EN[card.querySelector("img").getAttribute("src").split("/").pop()];
  if (!t) return;
  set(card.querySelector(".event-news-category"), t[0]);
  set(card.querySelector("h3"), t[1]);
  return { card, id: card.dataset.description, en: t[2] };
}).filter(Boolean);

// Deskripsi pop-up ikut berganti saat main.js mengganti bahasa
const probe = document.querySelector('.nav-menu a[href="#galeri"]');
const sync = () => {
  const en = probe.textContent.trim() === probe.dataset.en;
  cards.forEach(c => c.card.dataset.description = en ? c.en : c.id);
};
new MutationObserver(sync).observe(probe, { childList: true, characterData: true, subtree: true });
sync();
})();
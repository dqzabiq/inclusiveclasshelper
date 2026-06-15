const storageKeys = {
  profile: "profile",
  checklist: "checklist",
  rpi: "rpiDraft",
  planner: "plannerDraft",
  records: "behaviourRecords",
  notes: "collabNotes",
};

const AUTH_SESSION_KEY = "inclusiveClassHelperTeacherSession";
const DEMO_TEACHER = {
  email: "demo@inclusiveclasshelper.local",
  demo: true,
};

let currentTeacher = loadJson(AUTH_SESSION_KEY, null);

const studentCategories = [
  "Autisme",
  "ADHD",
  "Disleksia",
  "Masalah pembelajaran",
  "Masalah pendengaran",
  "Masalah penglihatan",
  "Masalah fizikal",
  "Masalah pertuturan",
];

const subjects = ["Bahasa Melayu", "Matematik", "Sains", "Bahasa Inggeris", "Pendidikan Islam", "Sejarah"];

const moduleLinks = [
  ["profile", "Profil Murid", "Fahami kekuatan, cabaran, pencetus stres dan sokongan murid."],
  ["adaptasi", "Cadangan Ubah Suai PdP", "Jana cadangan ubah suai pengajaran ikut subjek dan kategori murid."],
  ["bahan", "Bank Bahan", "Pilih lembaran kerja mudah, bergambar atau pilihan jawapan."],
  ["visual", "Visual Aid", "Cetak kad emosi, rutin, arahan dan keperluan asas."],
  ["strategi", "Strategi Tingkah Laku", "Dapatkan tindakan praktikal untuk situasi kelas."],
  ["rpi", "RPI Ringkas", "Susun matlamat, strategi, BBM, pentaksiran dan catatan perkembangan."],
  ["checklist", "Checklist Inklusif", "Semak amalan kelas mesra inklusif."],
  ["planner", "Rancangan Pengajaran Inklusif", "Bina rancangan PdP inklusif."],
  ["tracker", "Behaviour Tracker", "Rekod punca, strategi dan respon murid."],
  ["buddy", "Buddy System", "Bina sokongan rakan sebaya melalui misi harian."],
  ["emergency", "Emergency Support", "Langkah segera apabila murid meltdown."],
  ["kolaborasi", "Kolaborasi Guru", "Simpan catatan antara guru PPKI dan guru subjek."],
];

const adaptationRules = {
  Autisme: [
    "Sediakan jadual visual sebelum aktiviti bermula.",
    "Maklumkan perubahan aktiviti lebih awal.",
    "Kurangkan arahan lisan yang panjang.",
    "Gunakan social story atau contoh bergambar.",
    "Sediakan ruang tenang jika murid overstimulated.",
  ],
  ADHD: [
    "Guna aktiviti pendek dengan sasaran yang jelas.",
    "Selitkan pergerakan terkawal antara tugasan.",
    "Letak murid berhampiran guru dan jauh daripada gangguan.",
    "Beri tugasan satu demi satu.",
    "Gunakan timer visual dan peneguhan positif.",
  ],
  Disleksia: [
    "Gunakan font besar, jelas dan jarak baris selesa.",
    "Kurangkan jumlah teks pada satu masa.",
    "Pecahkan arahan kepada langkah kecil.",
    "Gunakan gambar sokongan dan kad perkataan berwarna.",
    "Benarkan bacaan berpasangan dan masa tambahan.",
  ],
  "Masalah pembelajaran": [
    "Gunakan bahan maujud dan contoh siap.",
    "Pecahkan tugasan kepada langkah kecil.",
    "Kurangkan bilangan soalan tanpa menurunkan objektif utama.",
    "Sediakan pilihan jawapan atau padanan gambar.",
    "Ulang arahan dengan bahasa mudah.",
  ],
  "Masalah pendengaran": [
    "Pastikan muka guru jelas kelihatan semasa bercakap.",
    "Sediakan arahan bertulis dan visual.",
    "Gunakan isyarat tangan yang konsisten.",
    "Kurangkan bunyi latar semasa penerangan.",
    "Pasangkan murid dengan buddy yang peka.",
  ],
  "Masalah penglihatan": [
    "Gunakan teks besar dan kontras tinggi.",
    "Bacakan arahan penting dengan jelas.",
    "Elakkan lembaran terlalu padat.",
    "Sediakan objek sebenar atau bahan sentuhan.",
    "Letakkan murid pada posisi paling sesuai untuk melihat papan.",
  ],
  "Masalah fizikal": [
    "Pastikan laluan dan tempat duduk mudah dicapai.",
    "Benarkan cara respon alternatif seperti lisan atau pilihan kad.",
    "Kurangkan tugasan motor halus yang tidak berkaitan objektif.",
    "Sediakan masa tambahan.",
    "Gunakan rakan sokongan untuk aktiviti kumpulan.",
  ],
  "Masalah pertuturan": [
    "Benarkan murid menjawab melalui kad, pilihan ya/tidak atau tulisan.",
    "Beri masa menunggu sebelum membantu murid menjawab.",
    "Modelkan frasa pendek tanpa memaksa murid mengulang segera.",
    "Gunakan gambar untuk menyokong komunikasi.",
    "Elakkan membetulkan pertuturan di hadapan rakan secara memalukan.",
  ],
};

const subjectPlans = {
  "Bahasa Melayu": ["Kad perkataan", "Bacaan berpasangan", "Gunakan kad bergambar, font besar dan aktiviti padanan."],
  Matematik: ["Pembilang maujud", "Semak langkah kerja", "Mulakan dengan objek sebenar sebelum simbol nombor."],
  Sains: ["Gambar proses", "Label gambar", "Gunakan eksperimen mini dan kad langkah."],
  "Bahasa Inggeris": ["Flash card", "Listen and match", "Pasangkan perkataan dengan gambar sebelum membaca frasa."],
  "Pendidikan Islam": ["Kad urutan", "Demonstrasi ringkas", "Gunakan langkah bergambar dan bacaan perlahan."],
  Sejarah: ["Garis masa", "Susun kad fakta", "Ringkaskan fakta kepada tiga kad utama."],
};

const materials = [
  ["Kata Nama", "Tahap 1", "Padankan gambar dengan perkataan", ["Kucing", "Buku", "Kerusi", "Bola"], "Murid memadankan gambar objek dengan perkataan mudah."],
  ["Kata Nama", "Tahap 2", "Bulatkan kata nama dalam ayat mudah", ["Ali membaca buku.", "Ibu memegang payung.", "Kucing tidur di bawah meja."], "Gunakan ayat pendek dan ruang jawapan yang besar."],
  ["Kata Nama", "Tahap 3", "Bina ayat pendek berdasarkan gambar", ["Ini ____.", "Saya nampak ____.", "____ itu besar."], "Murid memilih kata nama dan membina ayat dua hingga lima perkataan."],
  ["Membaca Petikan", "Tahap 1", "Baca frasa bergambar", ["bola merah", "buku biru", "kerusi kecil"], "Sesuai untuk bacaan berpasangan dan murid disleksia."],
  ["Nombor Asas", "Tahap 1", "Padankan nombor dengan kuantiti", ["1 - satu objek", "2 - dua objek", "3 - tiga objek"], "Gunakan pembilang maujud sebelum murid menulis jawapan."],
  ["Susun Langkah", "Tahap 2", "Susun rutin basuh tangan", ["Basahkan tangan", "Letak sabun", "Gosok tangan", "Bilas", "Lap tangan"], "Boleh dipotong menjadi kad urutan visual."],
];

const visualCards = [
  ["Arahan", "Dengar", "listen", "Mata kepada guru, tangan di meja."],
  ["Arahan", "Duduk", "sit", "Duduk di tempat sendiri."],
  ["Arahan", "Tulis", "write", "Tulis jawapan perlahan-lahan."],
  ["Arahan", "Baca", "read", "Baca bersama guru atau buddy."],
  ["Arahan", "Angkat tangan", "raise-hand", "Angkat tangan sebelum bercakap."],
  ["Rutin", "Beratur", "queue", "Beratur di belakang rakan."],
  ["Rutin", "Simpan buku", "pack-book", "Letak buku di dalam beg."],
  ["Emosi", "Saya marah", "angry", "Saya perlu ruang bertenang."],
  ["Emosi", "Saya sedih", "sad", "Saya mahu ditemani guru."],
  ["Keperluan", "Saya mahu rehat", "rest", "Saya perlukan sensory break."],
  ["Keperluan", "Saya perlukan bantuan", "help", "Tolong ulang arahan."],
  ["Keperluan", "Saya mahu ke tandas", "toilet", "Saya perlu ke tandas."],
];

const behaviorStrategies = {
  "Murid tidak fokus": [
    "Sebut nama murid sebelum memberi arahan.",
    "Beri arahan pendek dan tunjuk contoh siap.",
    "Pecahkan tugasan kepada bahagian kecil.",
    "Beri rehat sensori 2-3 minit.",
    "Dudukkan murid jauh daripada gangguan.",
  ],
  "Murid mudah marah": [
    "Gunakan suara rendah dan arahan minimum.",
    "Validasi emosi murid tanpa berbahas.",
    "Alihkan murid daripada punca konflik jika selamat.",
    "Beri pilihan dua tindakan yang boleh diterima.",
    "Catat punca selepas murid kembali tenang.",
  ],
  "Murid tidak mahu buat kerja": [
    "Kurangkan tugasan kepada langkah pertama sahaja.",
    "Beri pilihan: menulis tiga ayat atau padankan gambar.",
    "Tunjukkan contoh dan buat satu item bersama murid.",
    "Gunakan timer pendek dan pujian khusus.",
    "Sediakan aktiviti pengukuhan yang lebih visual.",
  ],
  "Murid mengganggu rakan": [
    "Alihkan tempat duduk dengan tenang.",
    "Beri tugas kecil seperti memegang kad atau menyusun bahan.",
    "Gunakan peringatan visual tentang peraturan kelas.",
    "Latih skrip minta maaf atau minta giliran.",
    "Libatkan buddy yang sesuai jika keadaan stabil.",
  ],
  "Murid menangis": [
    "Jangan paksa murid bercakap segera.",
    "Tawarkan kad emosi atau pilihan ya/tidak.",
    "Beri ruang selamat dan masa bertenang.",
    "Kurangkan soalan bertalu-talu.",
    "Hubungi guru PPKI jika murid sukar pulih.",
  ],
  "Murid terlalu aktif": [
    "Sediakan aktiviti pendek dengan pergerakan terkawal.",
    "Berikan tugasan peranan seperti mengedar kad.",
    "Gunakan timer visual.",
    "Ulang jangkaan tingkah laku secara ringkas.",
    "Berikan rehat pergerakan sebelum tugasan bertulis.",
  ],
  "Murid tidak faham arahan": [
    "Ulang arahan dengan satu langkah sahaja.",
    "Tunjukkan gambar atau contoh fizikal.",
    "Minta murid pilih antara dua pilihan.",
    "Pasangkan murid dengan buddy.",
    "Semak kefahaman tanpa memalukan murid.",
  ],
  "Murid sensitif dengan bunyi": [
    "Kurangkan bunyi atau pindahkan murid ke ruang lebih tenang.",
    "Maklumkan bunyi kuat sebelum berlaku jika boleh.",
    "Benarkan strategi sensori yang sesuai.",
    "Elakkan menegur di hadapan kelas.",
    "Rekod bunyi pencetus untuk pencegahan seterusnya.",
  ],
};

const checklistItems = [
  ["Arahan ringkas", "Arahan diberikan dalam ayat pendek dan satu langkah."],
  ["Tempat duduk sesuai", "Murid duduk di posisi yang mengurangkan gangguan."],
  ["Bahan diubah suai", "Lembaran kerja disesuaikan mengikut tahap murid."],
  ["Sokongan visual", "Guru menggunakan gambar, contoh atau jadual visual."],
  ["Masa tambahan", "Murid diberi masa tambahan apabila diperlukan."],
  ["Ruang tenang", "Kelas mempunyai pilihan ruang rendah rangsangan."],
  ["Tugasan kecil", "Tugasan dipecahkan kepada langkah yang boleh dicapai."],
  ["Peneguhan positif", "Guru memberi pujian khusus dan token reward."],
  ["Buddy system", "Rakan sebaya dilibatkan secara terkawal."],
  ["Rekod perkembangan", "Perkembangan murid direkodkan secara ringkas."],
];

const emergencySteps = [
  "Bertenang dan pastikan keselamatan murid serta rakan sekelas.",
  "Kurangkan bunyi, cahaya atau orang yang mengerumuni murid.",
  "Jangan paksa murid menjawab ketika sedang meltdown.",
  "Beri ruang selamat dan masa untuk kembali tenang.",
  "Gunakan kad emosi, kad rehat atau pilihan ya/tidak.",
  "Hubungi guru PPKI, kaunselor atau pentadbir jika perlu.",
  "Catat punca, strategi dan respon selepas murid tenang.",
];

const defaultProfile = {
  name: "Ali Imran",
  className: "Tahun 3 Bestari",
  category: "Disleksia",
  learning: "Visual, font besar, bacaan berpasangan",
  strengths: "Minat gambar, cepat mengingat cerita, suka aktiviti padanan.",
  challenges: "Sukar membaca petikan panjang dan mudah hilang yakin apabila perlu membaca kuat.",
  triggers: "Teks terlalu padat, ditegur di hadapan rakan, masa menyalin terlalu panjang.",
  strategies: "Font besar, kad perkataan berwarna, arahan pendek, masa tambahan.",
  support: "Buddy membaca, lembaran kerja ringkas, pilihan jawapan bergambar.",
};

const defaultRpi = {
  student: "Ali Imran",
  duration: "4 minggu",
  current: "Murid boleh membaca perkataan KVKV dengan bimbingan dan gambar sokongan.",
  shortGoal: "Murid dapat membaca 5 perkataan KVKV dengan bimbingan.",
  longGoal: "Murid dapat membaca ayat pendek yang mengandungi perkataan KVKV secara lebih yakin.",
  strategy: "Kad imbasan, bacaan berulang, aktiviti padankan gambar dan bacaan berpasangan.",
  materials: "Kad imbasan, gambar objek, lembaran kerja tahap 1",
  assessment: "Senarai semak bacaan dan pemerhatian guru",
  notes: "Murid responsif kepada bahan visual dan pujian khusus.",
};

const defaultRecords = [
  ["2026-06-15", "Murid tidak mahu buat kerja", "Lembaran kerja terlalu panjang", "Pilihan menulis 3 ayat atau padankan gambar", "Menenangkan", "Murid memilih padanan gambar dan menyiapkan tugasan."],
  ["2026-06-14", "Murid tidak faham arahan", "Arahan lisan bertingkat", "Arahan satu langkah dengan contoh visual", "Menenangkan", "Murid lebih cepat mula tugasan."],
  ["2026-06-13", "Murid sensitif dengan bunyi", "Kelas sebelah bising", "Pindah ke meja hadapan dan beri sensory break", "Perlu masa tambahan", "Perlu maklumkan bunyi kuat lebih awal."],
].map(([date, behavior, trigger, strategy, response, note]) => ({ date, behavior, trigger, strategy, response, note }));

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

let records = loadTeacherJson(storageKeys.records, defaultRecords);
let notes = loadTeacherJson(storageKeys.notes, [
  {
    from: "Guru PPKI",
    forWhom: "Guru Bahasa Melayu",
    note: "Ali lebih mudah memahami arahan melalui gambar. Elakkan arahan lisan panjang dan beri masa tambahan untuk tugasan bertulis.",
    date: "15 Jun 2026",
  },
]);
let timerId = null;
let timerSeconds = 180;

function init() {
  bindAuth();
  fillSelect("#profileCategory", studentCategories);
  fillSelect("#adaptCategory", studentCategories);
  fillSelect("#plannerCategory", studentCategories);
  fillSelect("#adaptSubject", subjects);
  fillSelect("#plannerSubject", subjects);
  fillSelect("#trackBehavior", Object.keys(behaviorStrategies));
  renderDirectory();
  bindMenu();
  bindMoreMenu();
  bindProfile();
  bindAdaptation();
  bindMaterials();
  bindVisuals();
  bindStrategies();
  bindRpi();
  bindChecklist();
  bindPlanner();
  bindTracker();
  renderBuddy();
  bindEmergency();
  bindCollaboration();
  bindPrintButtons();
  bindNavState();
  $("#backToTop").addEventListener("click", () => {
    window.location.hash = "home";
  });
}

function bindAuth() {
  const loginForm = $("#loginForm");
  const demoButton = $("#demoMode");
  const logoutButton = $("#logoutTeacher");

  applyAuthState();

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = $("#loginEmail").value.trim().toLowerCase();
    const password = $("#loginPassword").value;
    if (!email || !email.includes("@") || !password) {
      $("#loginError").textContent = "Sila masukkan email dan password guru.";
      return;
    }
    loginTeacher({ email, demo: false });
  });

  demoButton.addEventListener("click", () => {
    loginTeacher(DEMO_TEACHER);
  });

  logoutButton.addEventListener("click", () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    window.location.hash = "";
    window.location.reload();
  });
}

function loginTeacher(teacher) {
  currentTeacher = {
    email: teacher.email.trim().toLowerCase(),
    demo: Boolean(teacher.demo),
    loginAt: new Date().toISOString(),
  };
  saveJson(AUTH_SESSION_KEY, currentTeacher);
  window.location.hash = "home";
  window.location.reload();
}

function applyAuthState() {
  const isLoggedIn = Boolean(currentTeacher?.email);
  document.body.classList.toggle("auth-locked", !isLoggedIn);
  $("#teacherSession").hidden = !isLoggedIn;
  if (isLoggedIn) return;
  window.setTimeout(() => $("#loginEmail").focus(), 0);
}

function renderDirectory() {
  $("#moduleDirectory").innerHTML = moduleLinks
    .map(
      ([id, title, text], index) => `
        <a class="content-card" href="#${id}">
          <span class="card-number">${pad(index + 1)}</span>
          <strong>${title}</strong>
          <p>${text}</p>
        </a>
      `,
    )
    .join("");
}

function bindMenu() {
  const toggle = $(".menu-toggle");
  const nav = $("#mobileNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

function bindMoreMenu() {
  const wrapper = $("#desktopMore");
  const button = $("#moreMenuButton");
  const menu = $("#moreMenu");
  if (!wrapper || !button || !menu) return;

  button.addEventListener("click", () => {
    const isOpen = wrapper.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });

  menu.addEventListener("click", (event) => {
    if (!event.target.matches("a")) return;
    wrapper.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (event) => {
    if (wrapper.contains(event.target)) return;
    wrapper.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    wrapper.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });
}

function bindProfile() {
  const profile = loadTeacherJson(storageKeys.profile, defaultProfile);
  setForm("#profileForm", profile);
  renderProfile(profile);
  $("#profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = readForm(event.currentTarget);
    saveTeacherJson(storageKeys.profile, value);
    renderProfile(value);
  });
  $("#resetProfile").addEventListener("click", () => {
    localStorage.removeItem(teacherStorageKey(storageKeys.profile));
    setForm("#profileForm", defaultProfile);
    renderProfile(defaultProfile);
  });
}

function renderProfile(profile) {
  $("#profileSummary").innerHTML = `
    <p class="eyebrow">Ringkasan murid</p>
    <h3>${esc(profile.name || "Nama murid")}</h3>
    <div class="meta-line">
      <span class="pill">${esc(profile.className || "Tahun / kelas")}</span>
      <span class="pill">${esc(profile.category || "Kategori")}</span>
      <span class="pill">${esc(profile.learning || "Cara belajar")}</span>
    </div>
    ${block("Kekuatan", profile.strengths)}
    ${block("Cabaran", profile.challenges)}
    ${block("Pencetus stres", profile.triggers)}
    ${block("Strategi berkesan", profile.strategies)}
    ${block("Sokongan diperlukan", profile.support)}
  `;
}

function bindAdaptation() {
  $("#adaptCategory").value = "Disleksia";
  ["#adaptSubject", "#adaptCategory"].forEach((selector) => $(selector).addEventListener("change", renderAdaptation));
  $("#adaptTopic").addEventListener("input", debounce(renderAdaptation, 200));
  $("#adaptationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    renderAdaptation();
  });
  renderAdaptation();
}

function renderAdaptation() {
  const subject = $("#adaptSubject").value;
  const category = $("#adaptCategory").value;
  const topic = $("#adaptTopic").value.trim() || "Topik PdP";
  const plan = subjectPlans[subject] || subjectPlans["Bahasa Melayu"];
  const suggestions = adaptationRules[category] || adaptationRules["Masalah pembelajaran"];
  $("#adaptationOutput").innerHTML = `
    <p class="eyebrow">Cadangan ubah suai PdP</p>
    <h3>${esc(subject)}: ${esc(topic)}</h3>
    <div class="meta-line">
      <span class="pill">${esc(category)}</span>
      <span class="pill">${esc(plan[0])}</span>
      <span class="pill">${esc(plan[1])}</span>
    </div>
    ${block("Objektif mudah", `Murid menguasai asas ${topic} dengan sokongan visual dan tugasan berperingkat.`)}
    <ul>${[...suggestions, plan[2]].map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
  `;
}

function bindMaterials() {
  fillSelect("#materialTopic", ["Semua", ...unique(materials.map(([topic]) => topic))]);
  fillSelect("#materialLevel", ["Semua", ...unique(materials.map(([, level]) => level))]);
  $("#materialTopic").addEventListener("change", renderMaterials);
  $("#materialLevel").addEventListener("change", renderMaterials);
  renderMaterials();
}

function renderMaterials() {
  const topic = $("#materialTopic").value;
  const level = $("#materialLevel").value;
  $("#materialGrid").innerHTML = materials
    .filter(([itemTopic, itemLevel]) => (topic === "Semua" || itemTopic === topic) && (level === "Semua" || itemLevel === level))
    .map(
      ([itemTopic, itemLevel, title, lines, note]) => `
        <article class="content-card">
          <span class="card-number">${esc(itemLevel.replace("Tahap ", "T"))}</span>
          <strong>${esc(title)}</strong>
          <p>${esc(note)}</p>
          <div class="meta-line"><span class="pill">${esc(itemTopic)}</span><span class="pill">${esc(itemLevel)}</span></div>
          <ul class="clean-list">${lines.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
        </article>
      `,
    )
    .join("");
}

function bindVisuals() {
  fillSelect("#visualCategory", ["Semua", ...unique(visualCards.map(([category]) => category))]);
  $("#visualCategory").addEventListener("change", renderVisuals);
  renderVisuals();
}

function renderVisuals() {
  const selected = $("#visualCategory").value;
  $("#visualAidGrid").innerHTML = visualCards
    .filter(([category]) => selected === "Semua" || category === selected)
    .map(
      ([category, title, icon, text]) => `
        <article class="visual-card">
          <span class="visual-symbol" aria-hidden="true">${visualIcon(icon)}</span>
          <div>
            <span class="pill">${esc(category)}</span>
            <strong>${esc(title)}</strong>
            <p>${esc(text)}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function visualIcon(name) {
  const icons = {
    listen: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="30" cy="32" r="13" fill="#ffd7ba" />
        <path d="M25 43c10 6 22 3 27-6 2-4 2-10-1-14" fill="none" stroke="#167c77" stroke-width="6" stroke-linecap="round" />
        <path d="M32 31c4-7 13-5 13 3 0 5-4 7-8 9" fill="none" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <path d="M55 22c6 4 9 10 9 18M62 15c8 6 13 15 13 26" fill="none" stroke="#5fa4d3" stroke-width="4" stroke-linecap="round" />
        <path d="M18 56c8-8 25-8 34 0v8H18z" fill="#7fd6c2" />
      </svg>
    `,
    sit: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="37" cy="20" r="10" fill="#ffd7ba" />
        <path d="M28 34h24c6 0 9 5 7 11l-4 13H31c-8 0-14-6-14-14 0-6 5-10 11-10z" fill="#8ed3f3" />
        <path d="M55 44h13v23M25 58h32" fill="none" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <path d="M33 58v10M57 58v10" fill="none" stroke="#d89725" stroke-width="5" stroke-linecap="round" />
      </svg>
    `,
    write: `
      <svg viewBox="0 0 80 80" role="img">
        <path d="M18 58h33" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <path d="M24 47c4 10 15 12 22 5" fill="none" stroke="#ffd7ba" stroke-width="12" stroke-linecap="round" />
        <path d="M38 48 62 24l9 9-24 24-13 4z" fill="#f4c64f" />
        <path d="m62 24 4-4c2-2 6-2 8 0s2 6 0 8l-3 5z" fill="#ee8265" />
        <path d="M47 57 34 61l4-13" fill="#ffffff" opacity=".65" />
      </svg>
    `,
    read: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="40" cy="18" r="9" fill="#ffd7ba" />
        <path d="M15 30c13-5 20-2 25 4 5-6 12-9 25-4v33c-12-5-20-2-25 4-5-6-13-9-25-4z" fill="#8ed3f3" />
        <path d="M40 34v33M22 41h12M46 41h12M22 51h12M46 51h12" fill="none" stroke="#0c5552" stroke-width="3" stroke-linecap="round" />
        <path d="M30 23c4 5 16 5 20 0" fill="none" stroke="#167c77" stroke-width="5" stroke-linecap="round" />
      </svg>
    `,
    "raise-hand": `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="40" cy="24" r="11" fill="#ffd7ba" />
        <path d="M28 47c5-10 19-10 24 0l5 18H23z" fill="#9edb8f" />
        <path d="M52 45c11-8 13-20 8-31" fill="none" stroke="#ffd7ba" stroke-width="10" stroke-linecap="round" />
        <path d="M24 45c-6 5-9 11-11 18" fill="none" stroke="#5fa4d3" stroke-width="8" stroke-linecap="round" />
        <path d="M34 24c3 3 9 3 12 0" fill="none" stroke="#0c5552" stroke-width="3" stroke-linecap="round" />
      </svg>
    `,
    queue: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="24" cy="24" r="8" fill="#ffd7ba" />
        <circle cx="43" cy="24" r="8" fill="#ffd7ba" />
        <circle cx="62" cy="24" r="8" fill="#ffd7ba" />
        <path d="M15 52c2-11 16-11 18 0v12H15z" fill="#7fd6c2" />
        <path d="M34 52c2-11 16-11 18 0v12H34z" fill="#f4c64f" />
        <path d="M53 52c2-11 16-11 18 0v12H53z" fill="#8ed3f3" />
        <path d="M12 68h60" stroke="#0c5552" stroke-width="4" stroke-linecap="round" />
      </svg>
    `,
    "pack-book": `
      <svg viewBox="0 0 80 80" role="img">
        <path d="M24 27h32c6 0 11 5 11 11v25H13V38c0-6 5-11 11-11z" fill="#8ed3f3" />
        <path d="M30 27v-4c0-5 4-8 10-8s10 3 10 8v4" fill="none" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <path d="M23 43h34v16H23z" fill="#fff8df" />
        <path d="M29 48h22M29 54h14" stroke="#167c77" stroke-width="3" stroke-linecap="round" />
      </svg>
    `,
    angry: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="40" cy="40" r="26" fill="#ffb4a8" />
        <path d="m27 31 11 5M53 31l-11 5" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <circle cx="31" cy="42" r="3" fill="#0c5552" />
        <circle cx="49" cy="42" r="3" fill="#0c5552" />
        <path d="M30 57c6-6 14-6 20 0" fill="none" stroke="#0c5552" stroke-width="4" stroke-linecap="round" />
      </svg>
    `,
    sad: `
      <svg viewBox="0 0 80 80" role="img">
        <circle cx="40" cy="40" r="26" fill="#b7d8ff" />
        <circle cx="31" cy="37" r="3" fill="#0c5552" />
        <circle cx="49" cy="37" r="3" fill="#0c5552" />
        <path d="M30 58c6-7 14-7 20 0" fill="none" stroke="#0c5552" stroke-width="4" stroke-linecap="round" />
        <path d="M54 45c5 7 1 12-3 12s-7-5-2-12z" fill="#5fa4d3" />
      </svg>
    `,
    rest: `
      <svg viewBox="0 0 80 80" role="img">
        <path d="M16 48c8 12 28 17 45 2-15 1-27-12-23-29-17 6-27 19-22 27z" fill="#bca9f2" />
        <path d="M18 59h45c5 0 8 3 8 8H10c0-5 3-8 8-8z" fill="#fff1c7" />
        <path d="M48 23h10M55 16v14" stroke="#5fa4d3" stroke-width="4" stroke-linecap="round" />
      </svg>
    `,
    help: `
      <svg viewBox="0 0 80 80" role="img">
        <path d="M18 47c9-7 18-7 26 0" fill="none" stroke="#ffd7ba" stroke-width="12" stroke-linecap="round" />
        <path d="M62 47c-9-7-18-7-26 0" fill="none" stroke="#ffd7ba" stroke-width="12" stroke-linecap="round" />
        <path d="M40 56c-10-7-18-13-18-23 0-7 5-12 12-12 4 0 7 2 9 5 2-3 5-5 9-5 7 0 12 5 12 12 0 10-14 20-24 23z" fill="#ee8265" />
        <path d="M22 60h36" stroke="#0c5552" stroke-width="4" stroke-linecap="round" />
      </svg>
    `,
    toilet: `
      <svg viewBox="0 0 80 80" role="img">
        <path d="M27 17h26v42H27z" fill="#8ed3f3" />
        <path d="M33 23h14v14H33z" fill="#ffffff" opacity=".75" />
        <circle cx="49" cy="41" r="3" fill="#0c5552" />
        <path d="M22 63h36M30 59v9M50 59v9" stroke="#0c5552" stroke-width="5" stroke-linecap="round" />
        <path d="M58 25c7 8 7 19 0 27" fill="none" stroke="#7fd6c2" stroke-width="4" stroke-linecap="round" />
      </svg>
    `,
  };

  return icons[name] || icons.help;
}

function bindStrategies() {
  fillSelect("#behaviorSelect", Object.keys(behaviorStrategies));
  $("#behaviorSelect").addEventListener("change", renderStrategy);
  renderStrategy();
}

function renderStrategy() {
  const behavior = $("#behaviorSelect").value;
  $("#behaviorOutput").innerHTML = `
    <p class="eyebrow">Strategi dicadangkan</p>
    <h3>${esc(behavior)}</h3>
    <ul>${behaviorStrategies[behavior].map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
  `;
}

function bindRpi() {
  const saved = loadTeacherJson(storageKeys.rpi, defaultRpi);
  setForm("#rpiForm", saved);
  renderRpi(saved);
  $("#rpiForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = readForm(event.currentTarget);
    saveTeacherJson(storageKeys.rpi, value);
    renderRpi(value);
  });
}

function renderRpi(value) {
  $("#rpiPreview").innerHTML = `
    <p class="eyebrow">Preview RPI ringkas</p>
    <h3>${esc(value.student || "Nama murid")}</h3>
    <div class="meta-line"><span class="pill">${esc(value.duration || "Tempoh")}</span><span class="pill">${esc(value.assessment || "Pentaksiran")}</span></div>
    ${block("Tahap semasa", value.current)}
    ${block("Matlamat jangka pendek", value.shortGoal)}
    ${block("Matlamat jangka panjang", value.longGoal)}
    ${block("Strategi pengajaran", value.strategy)}
    ${block("Bahan bantu mengajar", value.materials)}
    ${block("Catatan perkembangan", value.notes)}
  `;
}

function bindChecklist() {
  const saved = loadTeacherJson(storageKeys.checklist, []);
  $("#checklistGrid").innerHTML = checklistItems
    .map(
      ([title, text], index) => `
        <label class="check-item">
          <input type="checkbox" value="${index}" ${saved.includes(index) ? "checked" : ""} />
          <span><strong>${esc(title)}</strong><span>${esc(text)}</span></span>
        </label>
      `,
    )
    .join("");
  $("#checklistGrid").addEventListener("change", () => {
    saveTeacherJson(storageKeys.checklist, $$("#checklistGrid input:checked").map((input) => Number(input.value)));
    updateChecklist();
  });
  updateChecklist();
}

function updateChecklist() {
  const score = Math.round(($$("#checklistGrid input:checked").length / checklistItems.length) * 100);
  $("#checklistScore").textContent = `${score}%`;
  $("#checklistRing").style.setProperty("--score-deg", `${score * 3.6}deg`);
}

function bindPlanner() {
  const saved = loadTeacherJson(storageKeys.planner, {
    subject: "Bahasa Melayu",
    year: "3",
    category: "Disleksia",
    time: "30 minit",
    topic: "Kata Nama",
  });
  setForm("#plannerForm", saved);
  renderPlanner(saved);
  $("#plannerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = readForm(event.currentTarget);
    saveTeacherJson(storageKeys.planner, value);
    renderPlanner(value);
  });
}

function renderPlanner(value) {
  const category = value.category || "Murid inklusif";
  const supports = adaptationRules[category] || adaptationRules["Masalah pembelajaran"];
  $("#plannerOutput").innerHTML = `
    <p class="eyebrow">Rancangan PdP inklusif</p>
    <h3>${esc(value.subject || "Subjek")} Tahun ${esc(value.year || "-")}: ${esc(value.topic || "Topik")}</h3>
    <div class="meta-line"><span class="pill">${esc(category)}</span><span class="pill">${esc(value.time || "Masa")}</span></div>
    ${block("Objektif pembelajaran", `Murid mengenal dan menggunakan isi utama berkaitan ${value.topic || "topik"} dengan sokongan visual.`)}
    ${block("Aktiviti permulaan", "Guru menunjukkan gambar atau bahan maujud dan mengaitkan dengan pengalaman murid.")}
    ${block("Aktiviti utama", "Murid membuat padanan gambar, membaca atau menyelesaikan tugasan pendek secara berperingkat.")}
    ${block(`Adaptasi untuk ${category}`, supports.slice(0, 4).join(" "))}
    ${block("BBM sesuai", "Kad gambar, kad perkataan, timer visual, lembaran kerja ringkas dan pilihan jawapan.")}
    ${block("Pentaksiran mudah", "Senarai semak, pemerhatian guru dan hasil tugasan pendek.")}
  `;
}

function bindTracker() {
  $("#trackDate").value = new Date().toISOString().slice(0, 10);
  $("#trackerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    records = [readForm(event.currentTarget), ...records].slice(0, 30);
    saveTeacherJson(storageKeys.records, records);
    event.currentTarget.reset();
    $("#trackDate").value = new Date().toISOString().slice(0, 10);
    renderTracker();
  });
  $("#exportCsv").addEventListener("click", exportCsv);
  $("#clearRecords").addEventListener("click", () => {
    if (!window.confirm("Padam semua rekod perkembangan?")) return;
    records = [];
    saveTeacherJson(storageKeys.records, records);
    renderTracker();
  });
  renderTracker();
}

function renderTracker() {
  renderChart();
  $("#recordList").innerHTML = records.length
    ? records
        .map(
          (record) => `
            <article class="record-item">
              <strong>${esc(formatDate(record.date))} | ${esc(record.behavior)}</strong>
              <p><strong>Punca:</strong> ${esc(record.trigger || "-")}</p>
              <p><strong>Strategi:</strong> ${esc(record.strategy || "-")}</p>
              <p><strong>Respon:</strong> ${esc(record.response || "-")} ${record.note ? `| ${esc(record.note)}` : ""}</p>
            </article>
          `,
        )
        .join("")
    : `<article class="record-item"><strong>Belum ada rekod</strong><p>Simpan rekod pertama untuk melihat tracker.</p></article>`;
}

function renderChart() {
  const rows = Object.keys(behaviorStrategies).map((behavior) => ({
    behavior,
    count: records.filter((record) => record.behavior === behavior).length,
  }));
  const max = Math.max(1, ...rows.map((row) => row.count));
  $("#trackerChart").innerHTML = `
    <p class="eyebrow">Ringkasan rekod</p>
    <h3>${records.length} catatan perkembangan</h3>
    <div class="chart-bars">
      ${rows
        .filter((row) => row.count)
        .map(
          (row) => `
            <div class="chart-row">
              <strong>${esc(row.behavior)}</strong>
              <div class="bar-track"><span style="width:${(row.count / max) * 100}%"></span></div>
              <span>${row.count}</span>
            </div>
          `,
        )
        .join("") || "<p>Belum ada data untuk graf.</p>"}
    </div>
  `;
}

function exportCsv() {
  const headers = ["Tarikh", "Tingkah Laku", "Punca", "Strategi", "Respon", "Catatan"];
  const csvRows = records.map((record) => [formatDate(record.date), record.behavior, record.trigger, record.strategy, record.response, record.note]);
  const csv = [headers, ...csvRows].map((row) => row.map((cell) => `"${String(cell || "").replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "inclusive-class-helper-tracker.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function renderBuddy() {
  const missions = [
    ["Misi 01", "Ajak rakan duduk bersama semasa aktiviti kumpulan."],
    ["Misi 02", "Bantu baca arahan tanpa menjawab untuk rakan."],
    ["Misi 03", "Ajak rakan bermain waktu rehat."],
    ["Misi 04", "Bantu rakan beratur dengan tenang."],
    ["Misi 05", "Beri pujian apabila rakan berjaya mencuba."],
    ["Misi 06", "Tunjukkan kad visual jika rakan keliru."],
  ];
  $("#buddyMissionGrid").innerHTML = missions
    .map(
      ([title, text]) => `
        <article class="content-card">
          <span class="card-number">${esc(title.replace("Misi ", ""))}</span>
          <strong>${esc(title)}</strong>
          <p>${esc(text)}</p>
        </article>
      `,
    )
    .join("");
}

function bindEmergency() {
  $("#emergencySteps").innerHTML = emergencySteps
    .map(
      (step, index) => `
        <article class="step-card">
          <span class="step-index">${index + 1}</span>
          <p>${esc(step)}</p>
        </article>
      `,
    )
    .join("");
  $("#startTimer").addEventListener("click", () => {
    if (timerId) return;
    timerId = window.setInterval(() => {
      timerSeconds = Math.max(0, timerSeconds - 1);
      renderTimer();
      if (!timerSeconds) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }, 1000);
  });
  $("#resetTimer").addEventListener("click", () => {
    window.clearInterval(timerId);
    timerId = null;
    timerSeconds = 180;
    renderTimer();
  });
}

function renderTimer() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  $("#calmTimer").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function bindCollaboration() {
  $("#collabForm").addEventListener("submit", (event) => {
    event.preventDefault();
    notes = [
      { ...readForm(event.currentTarget), date: new Date().toLocaleDateString("ms-MY", { day: "2-digit", month: "short", year: "numeric" }) },
      ...notes,
    ].slice(0, 20);
    saveTeacherJson(storageKeys.notes, notes);
    event.currentTarget.reset();
    renderNotes();
  });
  renderNotes();
}

function renderNotes() {
  $("#collabNotes").innerHTML = notes.length
    ? notes
        .map(
          (note) => `
            <article class="note-card">
              <strong>${esc(note.from || "Guru")} kepada ${esc(note.forWhom || "Guru")}</strong>
              <p>${esc(note.note || "")}</p>
              <span class="pill">${esc(note.date || "")}</span>
            </article>
          `,
        )
        .join("")
    : `<article class="note-card"><strong>Belum ada catatan</strong><p>Catatan kolaborasi akan muncul di sini.</p></article>`;
}

function bindPrintButtons() {
  $$("[data-print-section]").forEach((button) => {
    button.addEventListener("click", () => printSection(button.dataset.printSection));
  });
}

function printSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  document.body.classList.add("printing");
  section.classList.add("print-target");
  const cleanup = () => {
    document.body.classList.remove("printing");
    section.classList.remove("print-target");
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
  window.setTimeout(cleanup, 800);
}

function bindNavState() {
  const update = () => {
    const current = window.location.hash || "#home";
    $$("nav a").forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === current));
    const moreButton = $("#moreMenuButton");
    const moreLinks = $$("#moreMenu a");
    if (moreButton) {
      moreButton.classList.toggle("is-active", moreLinks.some((link) => link.getAttribute("href") === current));
    }
  };
  window.addEventListener("hashchange", update);
  update();
}

function fillSelect(selector, items) {
  $(selector).innerHTML = items.map((item) => `<option value="${esc(item)}">${esc(item)}</option>`).join("");
}

function setForm(selector, values) {
  const form = $(selector);
  Object.entries(values).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
}

function readForm(form) {
  const value = {};
  new FormData(form).forEach((fieldValue, key) => {
    value[key] = String(fieldValue).trim();
  });
  return value;
}

function block(title, text) {
  return `<div class="info-block"><strong>${esc(title)}</strong><p>${esc(text || "-")}</p></div>`;
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadTeacherJson(key, fallback) {
  return loadJson(teacherStorageKey(key), fallback);
}

function saveTeacherJson(key, value) {
  saveJson(teacherStorageKey(key), value);
}

function teacherStorageKey(key) {
  return `inclusiveClassHelper:${teacherKey()}:${key}`;
}

function teacherKey() {
  return String(currentTeacher?.email || "guest")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9@._-]/g, "_");
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("ms-MY", { day: "2-digit", month: "short", year: "numeric" });
}

function unique(items) {
  return [...new Set(items)];
}

function pad(number) {
  return String(number).padStart(2, "0");
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function debounce(callback, wait) {
  let timeoutId;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), wait);
  };
}

init();


/* ============================================================
   EDITABLE PERSONAL DATA — EDIT THIS OBJECT
   ============================================================ */
const PERSONAL = {
  fullName:        "CHANSA NISRIN",   /* EDIT: Your full name */
  bio:             "Deskripsi diri 2–3 kalimat Anda. Ceritakan siapa Anda dan apa passion Anda. Kalimat terakhir bisa berisi visi atau tujuan hidup Anda.", /* EDIT */
  photo:           "YOUR_PHOTO_HERE.jpg", /* EDIT: Path to your photo */
  videoBackground: "YOUR_VIDEO_HERE.mp4", /* EDIT: Path to your BG video */
  email:           "email@example.com",   /* EDIT */
  phone:           "08xxxxxxxxxx",        /* EDIT */
  location:        "Kota, Provinsi",      /* EDIT */
  dob:             "DD Bulan YYYY",       /* EDIT */
  quote:           "Tuliskan kata-kata mutiara atau kutipan yang bermakna bagi Anda.", /* EDIT */
  quoteAuthor:     "— Penulis / Anda Sendiri" /* EDIT */
};

/* ============================================================
   SKILLS DATA — EDIT THIS ARRAY
   ============================================================ */
const skills = [
  { name: "HTML",                category: "FRONTEND", level: 85 },
  { name: "CSS",                 category: "FRONTEND", level: 85 },
  { name: "JAVASCRIPT",          category: "FRONTEND", level: 40 },
  { name: "CISCO PACKET TRACER", category: "NETWORK",  level: 35 },
  { name: "NETWORKING",          category: "NETWORK",  level: 35 },
  { name: "UI/UX",               category: "DESIGN",   level: 85 },
  { name: "DESIGN GRAFIS",       category: "DESIGN",   level: 90 },
  { name: "CANVA",               category: "DESIGN",   level: 90 },
  { name: "ENGLISH SPEAKING",    category: "SOFT",     level: 95 },
  { name: "MANDARIN SPEAKING",   category: "SOFT",     level: 40 },
];

/* ============================================================
   PORTFOLIO PROJECTS — EDIT THIS ARRAY
   ============================================================ */
const projects = [
  {
    title:       "Design Grafis",
    image:       "image/KATALOG.png",
    description: "Proyek katalog digital interaktif yang menampilkan produk atau informasi secara visual dan terstruktur.",
    tags:        ["Canva", "IbisPaint"],
    link:        "https://drive.google.com/drive/folders/1h4DYq4tI8kYVy8te9jM4oq4YOIU42FMU?usp=drive_link"
  },
  {
    title:       "IoT Project",
    image:       "image/iot.jpg",
    description: "Proyek Internet of Things yang menghubungkan perangkat fisik dengan sistem digital untuk monitoring dan kontrol.",
    tags:        ["IoT", "Hardware", "Software"],
    link:        "#"
  },
  {
    title:       "Networking",
    image:       "image/networking.png",
    description: "Perancangan dan konfigurasi jaringan komputer menggunakan Cisco Packet Tracer, mencakup topologi LAN/WAN, dan router.",
    tags:        ["Cisco", "Networking", "Packet Tracer"],
    link:        "#"
  },
  {
    title:       "Web Development",
    image:       "image/web.png",
    description: "Proyek pengembangan web dengan tampilan modern dan responsif, dibangun menggunakan HTML, CSS, dan JavaScript.",
    tags:        ["UI/UX", "HTML", "CSS", "JavaScript"],
    link:        "https://canva.link/w0mrxzdx9pqmm51"
  },
];

/* ============================================================
   LOADING BAR
   ============================================================ */
window.addEventListener('load', () => {
  const fill = document.getElementById('loading-fill');
  if (fill) {
    setTimeout(() => { fill.style.width = '100%'; }, 100);
  }
});

/* ============================================================
   SILENT HILL MENU KEYBOARD NAVIGATION
   ============================================================ */
(function() {
  const items = document.querySelectorAll('.sh-menu-item');
  let selected = 0;

  function setSelected(idx) {
    items.forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
    selected = idx;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown')  { e.preventDefault(); setSelected((selected + 1) % items.length); }
    if (e.key === 'ArrowUp')    { e.preventDefault(); setSelected((selected - 1 + items.length) % items.length); }
    if (e.key === 'Enter')      { items[selected].click(); }
  });

  items.forEach((item, i) => {
    item.addEventListener('mouseenter', () => setSelected(i));
  });
})();

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   ACTIVE NAV DOTS
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navDots  = document.querySelectorAll('.nav-dot');
const backTop  = document.getElementById('back-to-top');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navDots.forEach(d => d.classList.toggle('active', d.dataset.section === id));
      backTop.classList.toggle('visible', id !== 'home');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ============================================================
   VISUAL NOVEL DIALOGUE — ABOUT ME
   ============================================================ */
(function vnAbout() {
  const scenes = [
    {
      topic:   "INTRO",
      speaker: "??????",
      lines: [
        "...",
        "Kamu datang juga.",
        "Ada yang ingin kamu ketahui tentang aku?"
      ]
    },
    {
      topic:   "FAMILY",
      speaker: "??????",
      lines: [
        "Keluarga...",
        "Saya berasal dari keluarga yang menjunjung tinggi nilai kebersamaan, pendidikan, dan kerja keras.",
        "Orang tua saya selalu memberikan dorongan untuk berkembang, baik secara akademik maupun personal.",
        "Kehangatan keluarga menjadi sumber motivasi terbesar saya."
      ]
    },
    {
      topic:   "EDUCATION",
      speaker: "??????",
      lines: [
        "Pendidikan...",
        "Saat ini saya menempuh pendidikan vokasi di SMKN 7 Semarang, jurusan Sistem Informasi Jaringan dan Aplikasi.",
        "Sebelumnya saya bersekolah di SMPN 15 Semarang dan SDN Pandean Lamper 01.",
        "Setiap jenjang membentuk saya menjadi pribadi yang lebih adaptif dan kritis."
      ]
    },
    {
      topic:   "HOBBIES",
      speaker: "??????",
      lines: [
        "Hobi...",
        "Di luar kegiatan akademik, saya aktif dalam komunitas dance.",
        "Saya juga suka mengeksplorasi dunia UI/UX, design grafis dan programming.",
        "Musik, Novel trhiller, dan estetika horror juga menjadi bagian dari dunia saya."
      ]
    },
    {
      topic:   "DREAMS",
      speaker: "??????",
      lines: [
        "Mimpi...",
        "Saya bercita-cita menjadi seorang yang berkecimpung di dunia teknologi kreatif.",
        "Ingin menciptakan produk digital yang tidak hanya fungsional, tapi juga punya estetika 'nyentrik'.",
        "Suatu hari, karya saya akan dikenal."
      ]
    },
    {
      topic:   "INTEREST",
      speaker: "??????",
      lines: [
        "Ketertarikan...",
        "Saya tertarik pada dunia teknologi, seni, dan estetika.",
        "Kemanusiaan, kepemimpinan, dan koneksi antar manusia juga sangat berarti bagi saya.",
        "Itulah mengapa saya aktif di PMR dan berbagai kegiatan sosial."
      ]
    }
  ];

  let sceneIdx = 0;
  let lineIdx  = 0;
  let typing   = false;
  let typeTimer = null;

  const speakerEl = document.getElementById('vn-speaker');
  const textEl    = document.getElementById('vn-text');
  const nextBtn   = document.getElementById('vn-next');
  const topicEl   = document.querySelector('.vn-topic');

  if (!speakerEl || !textEl || !nextBtn) return;

  function typeText(text, onDone) {
    textEl.innerHTML = '';
    typing = true;
    let i = 0;
    typeTimer = setInterval(() => {
      textEl.innerHTML = text.slice(0, i + 1);
      i++;
      if (i >= text.length) {
        clearInterval(typeTimer);
        typing = false;
        if (onDone) onDone();
      }
    }, 28);
  }

  function showLine() {
    const scene = scenes[sceneIdx];
    if (speakerEl) speakerEl.textContent = scene.speaker;
    if (topicEl)   topicEl.textContent   = '// ' + scene.topic;
    typeText(scene.lines[lineIdx]);
  }

  function advance() {
    // If still typing, skip to full text immediately
    if (typing) {
      clearInterval(typeTimer);
      typing = false;
      textEl.innerHTML = scenes[sceneIdx].lines[lineIdx];
      return;
    }

    lineIdx++;
    const scene = scenes[sceneIdx];

    if (lineIdx < scene.lines.length) {
      showLine();
    } else {
      // Move to next scene
      sceneIdx = (sceneIdx + 1) % scenes.length;
      lineIdx  = 0;
      showLine();
    }
  }

  nextBtn.addEventListener('click', advance);

  // Also allow spacebar / Enter to advance when about section is visible
  document.addEventListener('keydown', (e) => {
    const section = document.getElementById('about');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
  });

  // Start
  showLine();
})();

/* ============================================================
   BUILD SKILLS SECTION
   ============================================================ */
window.onload = function() {
  // Database nilai persen skill
  const skillValues = {
    html: 85,
    css: 80,
    javascript: 70,
    cisco: 75,
    publicSpeaking: 75,
    teamwork: 85,
    timeManagement: 80,
    problemSolving: 70,
    totalExp: 78
  };

  const skillEntries = document.querySelectorAll('.skill-entry, .total-exp-wrap');

  // Memicu animasi pengisian bar
  skillEntries.forEach(entry => {
    const bar = entry.querySelector('.skill-bar-fill, .total-exp-bar-fill');
    const percentText = entry.querySelector('.skill-percent');
    
    if (bar) {
      const skillKey = bar.getAttribute('data-skill');
      const percentValue = skillValues[skillKey];

      if (percentValue !== undefined) {
        // Mengubah width dari 0% di CSS ke nilai asli objek
        bar.style.width = percentValue + "%";
        
        if (percentText) {
          percentText.textContent = percentValue + "%";
        }
      }
    }
  });
};

/* ============================================================
   PORTFOLIO CAROUSEL
   ============================================================ */
(function buildCarousel() {
  const track  = document.getElementById('carousel-track');
  const dotsEl = document.getElementById('carousel-dots');
  const info   = document.getElementById('carousel-info');
  if (!track || !projects.length) return;

  let current = 0;
  const total = projects.length;

  // Build cards
  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'carousel-card hidden';
    card.dataset.index = i;
    card.innerHTML = `
      <img class="card-img"
           src="${p.image}"
           alt="${p.title}"
           onerror="this.style.background='linear-gradient(135deg,#1a1a1a,#0d0d0d)';this.style.display='block'">
      <div class="card-title">${p.title}</div>
      <div class="card-tags">${p.tags.map(t=>`<span class="card-tag">${t}</span>`).join('')}</div>
    `;
    card.addEventListener('click', () => goTo(i));
    track.appendChild(card);

    const dot = document.createElement('div');
    dot.className = 'carousel-dot';
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  function updateInfo(idx) {
    const p = projects[idx];
    info.style.opacity = '0';
    setTimeout(() => {
      info.innerHTML = `
        <div class="info-title">${p.title}</div>
        <div class="info-desc">${p.description}</div>
        <div class="info-tags">${p.tags.map(t=>`<span class="info-tag">${t}</span>`).join('')}</div>
        <a class="view-project-btn" href="${p.link}" target="_blank" rel="noopener">VIEW PROJECT →</a>
      `;
      info.style.opacity = '1';
    }, 200);
  }

  function goTo(idx) {
    const cards = track.querySelectorAll('.carousel-card');
    const dots  = dotsEl.querySelectorAll('.carousel-dot');
    current = ((idx % total) + total) % total;

    cards.forEach((card, i) => {
      card.className = 'carousel-card';
      const diff = ((i - current) % total + total) % total;
      const wrap = diff > total / 2 ? diff - total : diff;

      if      (wrap === 0)  card.classList.add('center');
      else if (wrap === -1) card.classList.add('left-1');
      else if (wrap === -2) card.classList.add('left-2');
      else if (wrap === 1)  card.classList.add('right-1');
      else if (wrap === 2)  card.classList.add('right-2');
      else                   card.classList.add('hidden');
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    updateInfo(current);
  }

  document.getElementById('prev-arrow').addEventListener('click', () => goTo(current - 1));
  document.getElementById('next-arrow').addEventListener('click', () => goTo(current + 1));

  // Keyboard
  document.addEventListener('keydown', (e) => {
    const section = document.getElementById('portfolio');
    const rect = section.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;
    if (e.key === 'ArrowLeft')  goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart',  e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',    e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
  });

  goTo(0);
})();

/* ============================================================
   BUILD CV SKILLS SUMMARY FROM skills ARRAY
   ============================================================ */
(function buildCvSkills() {
  const container = document.getElementById('cv-mini-skills');
  if (!container || !skills.length) return;

  container.innerHTML = skills.map(skill => `
    <div class="cv-mini-skill">
      <div class="cv-mini-skill-label">
        <span>${skill.name}</span>
        <span>${skill.level}%</span>
      </div>
      <div class="cv-mini-bar">
        <div class="cv-mini-bar-fill" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
})();

/* ============================================================
   POPULATE DYNAMIC CONTENT FROM PERSONAL OBJECT
   ============================================================ */
(function populatePersonal() {
  // Title
  const mainTitle = document.getElementById('main-title');
  if (mainTitle) mainTitle.textContent = PERSONAL.fullName;

  // All editable spans (optional: add IDs to elements and set them here)
  // The HTML above uses placeholder text; to fully auto-populate,
  // use JS selectors or add IDs to each element and set them here.
  // Example:
  // document.querySelector('.home-title').textContent = PERSONAL.fullName;
})();


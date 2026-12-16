/* ============================================================
   Portofolio — Dimas Arif Rahmansyah
   main.js — semua logika interaktif
   ============================================================ */

"use strict";

/* ===================== THEME ===================== */
const THEME_KEY = "dimas_theme";
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const html = document.documentElement;

function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  themeIcon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(saved || preferred);
}

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

initTheme();

/* ===================== DRAWER ===================== */
const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
const drawerScrim = document.getElementById("drawerScrim");

function openDrawer() {
  drawer.classList.add("is-open");
  drawerScrim.hidden = false;
  requestAnimationFrame(() => drawerScrim.classList.add("is-open"));
  menuBtn.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawerScrim.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  setTimeout(() => { drawerScrim.hidden = true; }, 350);
}

menuBtn.addEventListener("click", openDrawer);
drawerScrim.addEventListener("click", closeDrawer);
document.querySelectorAll(".drawer-link").forEach(link => {
  link.addEventListener("click", closeDrawer);
});

/* ===================== SCROLL EVENTS ===================== */
const appBar = document.getElementById("appBar");
const scrollProgress = document.getElementById("scrollProgress");
const fabTop = document.getElementById("fabTop");

function onScroll() {
  const scrollTop = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (scrollTop / docH) * 100 : 0;

  scrollProgress.style.width = pct + "%";
  appBar.classList.toggle("is-scrolled", scrollTop > 20);
  fabTop.hidden = scrollTop < 400;
  fabTop.classList.toggle("is-visible", scrollTop >= 400);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

fabTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ===================== ACTIVE NAV LINK ===================== */
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY + 100 >= section.offsetTop) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

/* ===================== TYPING EFFECT ===================== */
const typingTarget = document.getElementById("typingTarget");
const phrases = [
  "Data Science Student",
  "Machine Learning Enthusiast",
  "Web Developer",
  "AI Application Builder",
  "Virtual Assistant Professional",
];
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;
let typingTimeout;

function type() {
  const phrase = phrases[phraseIdx];
  if (!deleting) {
    typingTarget.textContent = phrase.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === phrase.length) {
      deleting = true;
      typingTimeout = setTimeout(type, 1800);
      return;
    }
  } else {
    typingTarget.textContent = phrase.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  typingTimeout = setTimeout(type, deleting ? 65 : 90);
}

setTimeout(type, 400);

/* ===================== COUNTER ANIMATION ===================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1600;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-value[data-count]").forEach(el => counterObserver.observe(el));

/* ===================== REVEAL ON SCROLL ===================== */
const revealEls = document.querySelectorAll("[data-reveal]");
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("is-revealed");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

revealEls.forEach(el => revealObserver.observe(el));

/* ===================== RIPPLE EFFECT (M3) ===================== */
function addRipple(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const ripple = document.createElement("span");
  const size = Math.max(rect.width, rect.height) * 1.6;
  ripple.className = "ripple";
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
  el.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

document.querySelectorAll(".btn, .filter-chip, .contact-link, .project-link, .icon-btn").forEach(el => {
  el.addEventListener("click", addRipple);
});

/* ===================== SNACKBAR ===================== */
let snackTimer;
const snackbar = document.getElementById("snackbar");

function showSnackbar(msg) {
  clearTimeout(snackTimer);
  snackbar.textContent = msg;
  snackbar.hidden = false;
  snackbar.classList.add("is-visible");
  snackTimer = setTimeout(() => {
    snackbar.classList.remove("is-visible");
    setTimeout(() => { snackbar.hidden = true; }, 350);
  }, 3000);
}

/* ===================== FOOTER YEAR ===================== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ===================== PROJECTS DATA ===================== */
const PROJECTS = [
  {
    id: "kelana-ai",
    title: "KELANA-AI",
    year: "2026",
    desc: "AI-powered travel planner — atur anggaran, durasi, dan gaya liburanmu lalu biarkan kecerdasan buatan menyusun jadwal perjalanan personal.",
    banner: "banner-ai",
    bannerIcon: "travel_explore",
    tags: [{ label: "TypeScript", cls: "tag-ts" }, { label: "React", cls: "tag-react" }, { label: "AI", cls: "tag-ml" }],
    links: [
      { label: "Live Demo", href: "https://kelana-ai-henna.vercel.app", cls: "pl-live" },
      { label: "GitHub", href: "https://github.com/dimasAR09/KELANA-AI", cls: "pl-code" },
    ],
    category: "ai",
  },
  {
    id: "neuronlab",
    title: "NeuronLab — Neural Network Playground",
    year: "2026",
    desc: "Playground neural network interaktif berbasis TensorFlow.js — visualisasi decision surface, bobot, aktivasi, dan training loss secara real-time langsung di browser.",
    banner: "banner-ai",
    bannerIcon: "hub",
    tags: [{ label: "JavaScript", cls: "tag-js" }, { label: "TensorFlow.js", cls: "tag-ml" }, { label: "AI", cls: "tag-nlp" }],
    links: [
      { label: "Live Demo", href: "https://neuron-aps.netlify.app/", cls: "pl-live" },
    ],
    category: "ai",
  },
  {
    id: "ai-workspace-stda",
    title: "AI Workspace — STDA4203",
    year: "2025",
    desc: "Tugas interaktif mata kuliah Pengantar Kecerdasan Artifisial: Machine Learning, CNN, NLP Sentimen, dan komparasi algoritma klasifikasi — dikemas sebagai web app.",
    banner: "banner-ai",
    bannerIcon: "neurology",
    tags: [{ label: "React", cls: "tag-react" }, { label: "TypeScript", cls: "tag-ts" }, { label: "ML", cls: "tag-ml" }, { label: "NLP", cls: "tag-nlp" }],
    links: [
      { label: "Live Demo", href: "https://stda4203i-workspace-tugas3.netlify.app/", cls: "pl-live" },
    ],
    category: "ai",
  },
  {
    id: "pancasila-ekonomi",
    title: "Analisis Pancasila — Bidang Ekonomi",
    year: "2026",
    desc: "Studi kasus nyata: depresiasi Rupiah, krisis IHSG & capital outflow, dan dampak KARHUTLA — dianalisis lewat kerangka nilai Pancasila sebagai paradigma pembangunan.",
    banner: "banner-analisis",
    bannerIcon: "bar_chart",
    tags: [{ label: "React", cls: "tag-react" }, { label: "TypeScript", cls: "tag-ts" }, { label: "Analisis", cls: "tag-nlp" }],
    links: [
      { label: "Live Demo", href: "https://studi-pancasila-bidang-ekonomi.netlify.app/", cls: "pl-live" },
    ],
    category: "analisis",
  },
  {
    id: "ticketing-kiro",
    title: "Ticketing App",
    year: "2026",
    desc: "Aplikasi manajemen tiket berbasis TypeScript — praktik implementasi sistem CRUD dengan antarmuka yang rapi.",
    banner: "banner-web",
    bannerIcon: "confirmation_number",
    tags: [{ label: "TypeScript", cls: "tag-ts" }],
    links: [
      { label: "GitHub", href: "https://github.com/dimasAR09/ticketing_kiro", cls: "pl-code" },
    ],
    category: "web",
  },
  {
    id: "api-textutility",
    title: "API Text Utility",
    year: "2026",
    desc: "API Python untuk utilitas teks: berbagai operasi pemrosesan string yang dikemas sebagai layanan backend sederhana.",
    banner: "banner-web",
    bannerIcon: "api",
    tags: [{ label: "Python", cls: "tag-py" }],
    links: [
      { label: "GitHub", href: "https://github.com/dimasAR09/API-TextUtility", cls: "pl-code" },
    ],
    category: "web",
  },
  {
    id: "kopi-app",
    title: "Kopi App",
    year: "2026",
    desc: "Aplikasi web pemesanan kopi berbasis JavaScript — antarmuka kasir sederhana dengan menu dinamis.",
    banner: "banner-web",
    bannerIcon: "coffee",
    tags: [{ label: "JavaScript", cls: "tag-js" }],
    links: [
      { label: "GitHub", href: "https://github.com/dimasAR09/kopi_app", cls: "pl-code" },
    ],
    category: "web",
  },
  {
    id: "calc-io",
    title: "calc.io",
    year: "2026",
    desc: "Kalkulator web dengan UI bersih berbasis TypeScript. Bisa digunakan langsung di browser.",
    banner: "banner-web",
    bannerIcon: "calculate",
    tags: [{ label: "TypeScript", cls: "tag-ts" }],
    links: [
      { label: "GitHub", href: "https://github.com/dimasAR09/calc.io", cls: "pl-code" },
    ],
    category: "web",
  },
  {
    id: "bigdata-sesi8",
    title: "Big Data — Sesi 8",
    year: "2026",
    desc: "Notebook dan pipeline untuk analisis big data: eksplorasi data skala besar, pemrosesan, dan visualisasi menggunakan Python.",
    banner: "banner-analisis",
    bannerIcon: "dataset",
    tags: [{ label: "Python", cls: "tag-py" }, { label: "Analisis", cls: "tag-nlp" }],
    links: [
      { label: "GitHub", href: "https://github.com/dimasAR09/BigData_sesi8", cls: "pl-code" },
    ],
    category: "analisis",
  },
];

/* ===================== RENDER PROJECTS ===================== */
const projectsGrid = document.getElementById("projectsGrid");

function buildProjectCard(proj) {
  const linksHTML = proj.links.map(l =>
    `<a href="${l.href}" target="_blank" rel="noopener" class="project-link ${l.cls}">
      <span class="material-symbols-rounded" aria-hidden="true">${l.cls === "pl-live" ? "open_in_new" : "code"}</span>
      ${l.label}
    </a>`
  ).join("");

  const tagsHTML = proj.tags.map(t =>
    `<span class="tag ${t.cls}">${t.label}</span>`
  ).join("");

  const article = document.createElement("article");
  article.className = "card project-card elevation-1 reveal";
  article.setAttribute("data-reveal", "");
  article.setAttribute("data-category", proj.category);
  article.dataset.id = proj.id;
  article.innerHTML = `
    <div class="project-banner ${proj.banner}" aria-hidden="true">
      <span class="material-symbols-rounded">${proj.bannerIcon}</span>
    </div>
    <div class="project-body">
      <div class="project-top">
        <h3 class="project-title">${proj.title}</h3>
        <span class="project-year">${proj.year}</span>
      </div>
      <p class="project-desc">${proj.desc}</p>
      <div class="project-tags">${tagsHTML}</div>
      <div class="project-links">${linksHTML}</div>
    </div>`;
  return article;
}

PROJECTS.forEach(proj => {
  const card = buildProjectCard(proj);
  projectsGrid.appendChild(card);
  revealObserver.observe(card);
  card.querySelectorAll(".project-link").forEach(el => el.addEventListener("click", addRipple));
});

/* ===================== FILTER PROJECTS ===================== */
const filterBtns = document.querySelectorAll(".filter-chip");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-selected", "false"); });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");

    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

/* ===================== GITHUB REPOS ===================== */
const REPOS_DATA = [
  { name: "KELANA-AI", desc: "AI-powered travel planner — isi form, dapatkan jadwal perjalanan personal.", lang: "TypeScript", url: "https://github.com/dimasAR09/KELANA-AI", homepage: "https://kelana-ai-henna.vercel.app" },
  { name: "NeuronLab", desc: "Neural network playground — visualisasi decision surface & training real-time di browser.", lang: "JavaScript", url: "https://neuron-aps.netlify.app/", homepage: "https://neuron-aps.netlify.app/" },
  { name: "ticketing_kiro", desc: "Aplikasi manajemen tiket berbasis TypeScript.", lang: "TypeScript", url: "https://github.com/dimasAR09/ticketing_kiro" },
  { name: "API-TextUtility", desc: "API Python untuk berbagai operasi pemrosesan teks.", lang: "Python", url: "https://github.com/dimasAR09/API-TextUtility" },
  { name: "kopi_app", desc: "Aplikasi kasir kopi dengan antarmuka dinamis.", lang: "JavaScript", url: "https://github.com/dimasAR09/kopi_app" },
  { name: "calc.io", desc: "Kalkulator web bersih berbasis TypeScript.", lang: "TypeScript", url: "https://github.com/dimasAR09/calc.io" },
  { name: "BigData_sesi8", desc: "Pipeline big data: eksplorasi dan visualisasi skala besar.", lang: "Python", url: "https://github.com/dimasAR09/BigData_sesi8" },
  { name: "My-web-server", desc: "Web server HTML tentang data diri — proyek web pertama.", lang: "HTML", url: "https://github.com/dimasAR09/My-web-server" },
  { name: "Virtual-Assisstant-portofolio-", desc: "Portofolio Virtual Assistant profesional.", lang: "HTML", url: "https://github.com/dimasAR09/Virtual-Assisstant-portofolio-" },
  { name: "project-dumbways-2-case-1-3", desc: "Jawaban studi kasus Dumbways bootcamp — sesi 2.", lang: "HTML", url: "https://github.com/dimasAR09/project-dumbways-2-case-1-3" },
];

const LANG_COLORS = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3776ab",
  HTML: "#e34f26",
  default: "#767680",
};

function buildRepoCard(repo) {
  const langColor = LANG_COLORS[repo.lang] || LANG_COLORS.default;
  const descText = repo.desc || "Tidak ada deskripsi.";
  const liveLink = repo.homepage
    ? `<a href="${repo.homepage}" target="_blank" rel="noopener" class="repo-link" title="Buka live demo">Live <span class="material-symbols-rounded">open_in_new</span></a>`
    : "";

  const div = document.createElement("article");
  div.className = "card repo-card elevation-1 reveal";
  div.setAttribute("data-reveal", "");
  div.innerHTML = `
    <div class="repo-head">
      <span class="material-symbols-rounded" aria-hidden="true">folder_code</span>
      <span class="repo-name">${repo.name}</span>
    </div>
    <p class="repo-desc">${descText}</p>
    <div class="repo-meta">
      ${repo.lang ? `<span class="repo-lang"><span class="lang-dot" style="background:${langColor}"></span>${repo.lang}</span>` : ""}
    </div>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:4px;">
      <a href="${repo.url}" target="_blank" rel="noopener" class="repo-link" title="Buka di GitHub">
        GitHub <span class="material-symbols-rounded">arrow_forward</span>
      </a>
      ${liveLink}
    </div>`;
  return div;
}

function renderRepos() {
  const ghGrid = document.getElementById("ghGrid");
  ghGrid.innerHTML = "";

  REPOS_DATA.forEach(repo => {
    const card = buildRepoCard(repo);
    ghGrid.appendChild(card);
    revealObserver.observe(card);
  });
}

function fetchAndRenderRepos() {
  fetch("https://api.github.com/users/dimasAR09/repos?per_page=100&sort=updated")
    .then(r => r.json())
    .then(repos => {
      const ghGrid = document.getElementById("ghGrid");
      ghGrid.innerHTML = "";
      repos.slice(0, 12).forEach(repo => {
        const enriched = {
          name: repo.name,
          desc: repo.description,
          lang: repo.language,
          url: repo.html_url,
          homepage: repo.homepage && repo.homepage.trim() ? repo.homepage : null,
        };
        const card = buildRepoCard(enriched);
        ghGrid.appendChild(card);
        revealObserver.observe(card);
      });
      showSnackbar("Repositori berhasil dimuat dari GitHub ✓");
    })
    .catch(() => {
      // Fallback ke data statis
      renderRepos();
    });
}

fetchAndRenderRepos();

/* ===================== PARALLAX HERO GLOW ===================== */
document.addEventListener("mousemove", e => {
  const { clientX: x, clientY: y } = e;
  const { innerWidth: w, innerHeight: h } = window;
  const dx = (x / w - 0.5) * 24;
  const dy = (y / h - 0.5) * 24;
  document.querySelector(".hero-glow-1").style.transform = `translate(${dx}px,${dy}px)`;
  document.querySelector(".hero-glow-2").style.transform = `translate(${-dx}px,${-dy}px)`;
});

/* ============================================================
   MULTIPLATFORM — History API, Back Button, Edge Swipe Gesture
   ============================================================ */

/* ===================== SECTION ORDER ===================== */
const SECTION_ORDER = ["hero", "tentang", "keahlian", "proyek", "github", "kontak"];

function getCurrentSectionIndex() {
  let current = 0;
  SECTION_ORDER.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && window.scrollY + window.innerHeight * 0.4 >= el.offsetTop) current = i;
  });
  return current;
}

function scrollToSection(id, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "instant", block: "start" });
}

/* ===================== HISTORY API (Back Button Support) =====================
   Pushes a state for each section so Android/iOS back button navigates 
   between sections instead of leaving the page.
   ============================================================ */
let lastPushedSection = "hero";
let isHistoryNavigation = false;

function pushSectionState(sectionId) {
  if (lastPushedSection === sectionId) return;
  lastPushedSection = sectionId;
  history.pushState({ section: sectionId }, "", "#" + sectionId);
}

// Push initial state
history.replaceState({ section: "hero" }, "", location.href);

// Handle back/forward navigation
window.addEventListener("popstate", event => {
  const targetId = (event.state && event.state.section) || "hero";
  isHistoryNavigation = true;
  scrollToSection(targetId);
  setTimeout(() => { isHistoryNavigation = false; }, 800);
});

// Track scroll and push history states
let historyScrollTimer;
window.addEventListener("scroll", () => {
  clearTimeout(historyScrollTimer);
  historyScrollTimer = setTimeout(() => {
    if (isHistoryNavigation) return;
    const idx = getCurrentSectionIndex();
    const id = SECTION_ORDER[idx];
    pushSectionState(id);
  }, 300);
}, { passive: true });

/* ===================== BOTTOM NAV ===================== */
const bottomNav = document.getElementById("bottomNav");
if (bottomNav) {
  const bottomItems = bottomNav.querySelectorAll(".bottom-nav-item");

  bottomItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetId = item.dataset.section;
      scrollToSection(targetId);
      pushSectionState(targetId);
    });
    item.addEventListener("click", addRipple);
  });

  // Update active state
  function updateBottomNav() {
    const idx = getCurrentSectionIndex();
    const currentId = SECTION_ORDER[idx];
    bottomItems.forEach(item => {
      item.classList.toggle("is-active", item.dataset.section === currentId);
    });
  }

  window.addEventListener("scroll", updateBottomNav, { passive: true });
  updateBottomNav();
}

/* ===================== EDGE SWIPE GESTURE =====================
   Detects swipe from left edge (< 32px) to navigate back (previous section).
   Detects swipe from right edge (> innerWidth - 32px) to navigate forward.
   Shows a visual indicator while swiping.
   ============================================================ */
const swipeIndicator = document.getElementById("swipeIndicator");
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;
let swipeActive = false;
const EDGE_THRESHOLD = 32;    // px from edge to trigger detection
const SWIPE_MIN_DIST = 60;    // minimum swipe distance
const SWIPE_MAX_Y = 80;       // maximum vertical drift allowed
const SWIPE_MAX_TIME = 500;   // ms

document.addEventListener("touchstart", e => {
  const touch = e.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
  touchStartTime = Date.now();
  swipeActive = touchStartX <= EDGE_THRESHOLD || touchStartX >= window.innerWidth - EDGE_THRESHOLD;

  if (swipeActive && swipeIndicator) {
    swipeIndicator.classList.add("is-peeking");
    // Mirror icon direction
    const icon = swipeIndicator.querySelector(".material-symbols-rounded");
    if (icon) {
      icon.textContent = touchStartX <= EDGE_THRESHOLD ? "swipe_right_alt" : "swipe_left_alt";
    }
  }
}, { passive: true });

document.addEventListener("touchmove", e => {
  if (!swipeActive) return;
  const touch = e.touches[0];
  const dx = touch.clientX - touchStartX;
  const dy = Math.abs(touch.clientY - touchStartY);

  // Cancel if too much vertical movement
  if (dy > SWIPE_MAX_Y) { swipeActive = false; hideSwipeIndicator(); return; }

  if (swipeIndicator && Math.abs(dx) > 10) {
    swipeIndicator.classList.add("is-active");
  }
}, { passive: true });

document.addEventListener("touchend", e => {
  if (!swipeActive) return;
  hideSwipeIndicator();

  const touch = e.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = Math.abs(touch.clientY - touchStartY);
  const dt = Date.now() - touchStartTime;

  swipeActive = false;
  if (Math.abs(dx) < SWIPE_MIN_DIST) return;
  if (dy > SWIPE_MAX_Y) return;
  if (dt > SWIPE_MAX_TIME) return;

  const idx = getCurrentSectionIndex();

  // Swipe right from left edge → go to previous section
  if (touchStartX <= EDGE_THRESHOLD && dx > 0) {
    const prevIdx = Math.max(0, idx - 1);
    if (prevIdx < idx) {
      scrollToSection(SECTION_ORDER[prevIdx]);
      pushSectionState(SECTION_ORDER[prevIdx]);
      showSnackbar("← " + getSectionLabel(SECTION_ORDER[prevIdx]));
    } else {
      // Already at first section — history.back() to leave/previous page
      showSnackbar("Sudah di halaman awal");
    }
  }

  // Swipe left from right edge → go to next section
  if (touchStartX >= window.innerWidth - EDGE_THRESHOLD && dx < 0) {
    const nextIdx = Math.min(SECTION_ORDER.length - 1, idx + 1);
    if (nextIdx > idx) {
      scrollToSection(SECTION_ORDER[nextIdx]);
      pushSectionState(SECTION_ORDER[nextIdx]);
      showSnackbar("→ " + getSectionLabel(SECTION_ORDER[nextIdx]));
    }
  }
}, { passive: true });

document.addEventListener("touchcancel", () => {
  swipeActive = false;
  hideSwipeIndicator();
}, { passive: true });

function hideSwipeIndicator() {
  if (swipeIndicator) {
    swipeIndicator.classList.remove("is-peeking", "is-active");
  }
}

function getSectionLabel(id) {
  const labels = {
    hero: "Beranda", tentang: "Tentang", keahlian: "Keahlian",
    proyek: "Proyek", github: "GitHub", kontak: "Kontak",
  };
  return labels[id] || id;
}

/* ===================== KEYBOARD NAVIGATION =====================
   Arrow keys to navigate between sections (accessibility + desktop UX)
   ============================================================ */
document.addEventListener("keydown", e => {
  // Only trigger if no input is focused
  if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;

  const idx = getCurrentSectionIndex();
  if (e.key === "ArrowDown" || e.key === "PageDown") {
    e.preventDefault();
    const next = Math.min(SECTION_ORDER.length - 1, idx + 1);
    scrollToSection(SECTION_ORDER[next]);
    pushSectionState(SECTION_ORDER[next]);
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    const prev = Math.max(0, idx - 1);
    scrollToSection(SECTION_ORDER[prev]);
    pushSectionState(SECTION_ORDER[prev]);
  }
});

/* ===================== PWA INSTALL PROMPT ===================== */
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredInstallPrompt = e;

  // Show snackbar after 4 seconds
  setTimeout(() => {
    if (!deferredInstallPrompt) return;
    const snack = document.getElementById("snackbar");
    if (snack) {
      clearTimeout(snackTimer);
      snack.innerHTML = `Tambahkan ke layar utama? <button onclick="installPWA()" style="background:none;border:none;color:var(--primary);font-weight:700;cursor:pointer;font-family:inherit;font-size:.88rem;padding:0 0 0 12px">INSTAL</button>`;
      snack.hidden = false;
      snack.classList.add("is-visible");
      snackTimer = setTimeout(() => {
        snack.classList.remove("is-visible");
        setTimeout(() => { snack.hidden = true; snack.textContent = ""; }, 350);
      }, 8000);
    }
  }, 4000);
});

window.installPWA = function() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.then(() => { deferredInstallPrompt = null; });
};

window.addEventListener("appinstalled", () => {
  showSnackbar("Aplikasi berhasil diinstal!");
  deferredInstallPrompt = null;
});

/* ===================== THEME COLOR META UPDATE ===================== */
function updateThemeColorMeta(theme) {
  const meta = document.querySelector('meta[name="theme-color"]:not([media])') ||
               (() => { const m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); return m; })();
  meta.content = theme === "dark" ? "#131318" : "#4f5fc4";
}

// Patch existing theme toggle
const _origApplyTheme = window._applyTheme;
const origThemeToggle = themeToggle;
origThemeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  updateThemeColorMeta(current === "dark" ? "light" : "dark");
});
// Initial
updateThemeColorMeta(html.getAttribute("data-theme") || "light");

/* ===================== ORIENTATION CHANGE ===================== */
window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    // Recalculate positions after orientation change
    const idx = getCurrentSectionIndex();
    if (typeof updateBottomNav === "function") updateBottomNav();
  }, 300);
});

/* ===================== PROFILE IMAGE LOAD ENHANCEMENT ===================== */
document.querySelectorAll('.avatar-card img').forEach(img => {
  img.addEventListener('load', () => {
    img.style.opacity = '1';
    img.style.transition = 'opacity 0.4s ease';
  });
  img.style.opacity = '0';
  if (img.complete) img.style.opacity = '1';
});

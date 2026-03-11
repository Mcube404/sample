const page = document.body.dataset.page;
const params = new URLSearchParams(window.location.search);

const $ = (id) => document.getElementById(id);
const encode = encodeURIComponent;

function initGlobalUI() {
  const storedTheme = localStorage.getItem("goroyal-theme") || "light";
  if (storedTheme === "dark") document.body.classList.add("dark");
  const themeToggle = $("theme-toggle");
  if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const dark = document.body.classList.contains("dark");
      localStorage.setItem("goroyal-theme", dark ? "dark" : "light");
      themeToggle.textContent = dark ? "☀️" : "🌙";
    });
  }

  const navToggle = $("mobile-menu-toggle");
  const nav = $("main-nav");
  navToggle?.addEventListener("click", () => nav?.classList.toggle("open"));

  const searchForm = $("header-search");
  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("search-input").value.trim();
    if (q) window.location.href = `search.html?q=${encode(q)}`;
  });
}

function setBreadcrumb(items) {
  const wrap = $("breadcrumbs");
  if (!wrap) return;
  wrap.innerHTML = items.map((item, i) => {
    const isLast = i === items.length - 1;
    return isLast ? `<span>${item.label}</span>` : `<a href="${item.href}">${item.label}</a>`;
  }).join(" › ");
}

function personaById(id) {
  return goRoyalData.personas.find((p) => p.id === id);
}

function categoryById(persona, id) {
  return persona?.categories.find((c) => c.id === id);
}

function productCard(item) {
  return `<article class="product-card"><img src="${item.image}" alt="${item.title}"><strong>${item.title}</strong><a href="${item.link}">View details</a></article>`;
}

function renderHome() {
  setBreadcrumb([{ label: "Home", href: "index.html" }]);
  const carousel = $("persona-carousel");
  carousel.innerHTML = goRoyalData.personas.map((p) => `<a href="category.html?persona=${p.id}"><h3>${p.name}</h3><p>${p.summary}</p><span>Explore categories →</span></a>`).join("");
  $("carousel-prev").onclick = () => carousel.scrollBy({ left: -280, behavior: "smooth" });
  $("carousel-next").onclick = () => carousel.scrollBy({ left: 280, behavior: "smooth" });

  const feed = $("social-feed");
  const feedMarkup = () => goRoyalData.socialFeed.map((post) => `
    <article class="social-card">
      <strong>${post.network}</strong>
      <p>${post.text}</p>
      <footer><span>${post.user}</span><button type="button">❤ ${post.likes}</button></footer>
    </article>`).join("");
  feed.innerHTML = feedMarkup();
  $("refresh-feed").addEventListener("click", () => {
    goRoyalData.socialFeed.sort(() => Math.random() - 0.5);
    feed.innerHTML = feedMarkup();
  });
}

function renderCategory() {
  const persona = personaById(params.get("persona"));
  if (!persona) return;
  $("category-title").textContent = persona.name;
  setBreadcrumb([
    { label: "Home", href: "index.html" },
    { label: persona.name, href: `category.html?persona=${persona.id}` }
  ]);
  $("subcategory-grid").innerHTML = persona.categories.map((c) => `<a class="card" href="subcategory.html?persona=${persona.id}&category=${c.id}"><h3>${c.name}</h3><p class="muted">Open product results</p></a>`).join("");
}

function renderSubcategory() {
  const persona = personaById(params.get("persona"));
  const category = categoryById(persona, params.get("category"));
  if (!persona || !category) return;
  $("results-title").textContent = `${persona.name} • ${category.name}`;
  setBreadcrumb([
    { label: "Home", href: "index.html" },
    { label: persona.name, href: `category.html?persona=${persona.id}` },
    { label: category.name, href: `subcategory.html?persona=${persona.id}&category=${category.id}` }
  ]);
  const products = buildProducts(persona.name, category.name);
  $("top-rated-grid").innerHTML = products.topRated.map(productCard).join("");
  $("sponsored-grid").innerHTML = products.sponsored.map(productCard).join("");
}

function allProducts() {
  return goRoyalData.personas.flatMap((p) => p.categories.flatMap((c) => {
    const products = buildProducts(p.name, c.name);
    return [
      ...products.topRated.map((x) => ({ ...x, type: "topRated", persona: p, category: c })),
      ...products.sponsored.map((x) => ({ ...x, type: "sponsored", persona: p, category: c }))
    ];
  }));
}

function renderSearch() {
  const q = (params.get("q") || "").trim().toLowerCase();
  setBreadcrumb([
    { label: "Home", href: "index.html" },
    { label: "Search", href: `search.html?q=${encode(q)}` }
  ]);
  $("search-title").textContent = `Search: "${q || "All"}"`;
  const matches = allProducts().filter((p) => {
    const hay = `${p.title} ${p.persona.name} ${p.category.name}`.toLowerCase();
    return !q || hay.includes(q);
  });
  $("search-meta").textContent = `${matches.length} matching products`;
  $("top-rated-grid").innerHTML = matches.filter((m) => m.type === "topRated").map(productCard).join("") || "<p class='muted'>No top rated matches.</p>";
  $("sponsored-grid").innerHTML = matches.filter((m) => m.type === "sponsored").map(productCard).join("") || "<p class='muted'>No sponsored matches.</p>";
}

function renderArchive() {
  setBreadcrumb([{ label: "Home", href: "index.html" }, { label: "Archive", href: "archive.html" }]);
  $("archive-list").innerHTML = Object.entries(goRoyalData.archive).map(([month, items]) => `<section class="archive-month"><h3>${month}</h3><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul></section>`).join("");
}

function setupForms() {
  const bind = (formId, msgId, text) => {
    const form = $(formId);
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      $(msgId).textContent = text;
      form.reset();
    });
  };
  bind("advertise-form", "advertise-msg", "Thanks! Our partnerships team will contact you soon.");
  bind("contact-form", "contact-msg", "Message sent. We'll respond shortly.");
}

function renderSimple(pageName) {
  setBreadcrumb([{ label: "Home", href: "index.html" }, { label: pageName, href: `${page}.html` }]);
}

initGlobalUI();
setupForms();
if (page === "home") renderHome();
if (page === "category") renderCategory();
if (page === "subcategory") renderSubcategory();
if (page === "search") renderSearch();
if (page === "archive") renderArchive();
if (page === "advertise") renderSimple("Advertise");
if (page === "about") renderSimple("About");
if (page === "contact") renderSimple("Contact");

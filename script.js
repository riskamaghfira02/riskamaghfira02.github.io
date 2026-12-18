const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const viewer = document.getElementById("viewer");
const frame = document.getElementById("viewer-frame");

function el(tag, cls) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  return node;
}

// Membuat dua versi elemen (Inggris dan Indonesia). lang.js menampilkan salah satunya.
function pair(tag, en, id, cls, setup) {
  return [["en", en], ["id", id]].map(([lang, text]) => {
    const node = el(tag, cls);
    node.lang = lang;
    if (lang === "id") node.hidden = true;
    node.textContent = text;
    if (setup) setup(node, lang);
    return node;
  });
}

function bilingual(parent, en, id) {
  pair("span", en, id).forEach(n => parent.append(n));
  return parent;
}

function card(item) {
  const c = el("article", "card");
  c.dataset.category = item.category;
  const tag = el("p", "tag");
  const h = el("h3");
  const d = el("p");
  c.append(bilingual(tag, item.category, item.category_id), bilingual(h, item.title, item.title_id), bilingual(d, item.description, item.description_id));
  const foot = el("div", "card-foot");
  if (item.figma) {
    pair("button", "Preview design", "Lihat desain", "btn", node => {
      node.onclick = () => {
        document.getElementById("viewer-title").textContent = document.documentElement.lang === "id" ? item.title_id : item.title;
        frame.src = "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(item.figma);
        viewer.showModal();
      };
    }).forEach(n => foot.append(n));
  }
  if (item.link) {
    pair("a", "Open", "Buka", "btn", (node, lang) => {
      node.href = lang === "id" && item.link_id ? item.link_id : item.link;
      if (/^https?:/.test(node.href) && node.origin !== location.origin) { node.target = "_blank"; node.rel = "noopener"; }
    }).forEach(n => foot.append(n));
  }
  if (!item.figma && !item.link) pair("span", "Coming soon", "Segera hadir", "soon").forEach(n => foot.append(n));
  c.append(foot);
  return c;
}

PORTFOLIO.forEach(item => grid.append(card(item)));

const seen = new Map();
PORTFOLIO.forEach(i => seen.set(i.category, i.category_id));
[["All", "All", "Semua"], ...[...seen].map(([k, v]) => [k, k, v])].forEach(([key, en, id]) => {
  const b = el("button");
  b.type = "button";
  bilingual(b, en, id);
  b.setAttribute("aria-pressed", key === "All");
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    grid.querySelectorAll(".card").forEach(c => {
      c.hidden = key !== "All" && c.dataset.category !== key;
    });
  };
  filters.append(b);
});

viewer.addEventListener("close", () => { frame.src = "about:blank"; });

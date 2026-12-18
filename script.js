const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const viewer = document.getElementById("viewer");
const frame = document.getElementById("viewer-frame");

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function card(item) {
  const c = el("article", "", "card");
  c.dataset.category = item.category;
  c.append(el("p", item.category, "tag"), el("h3", item.title), el("p", item.description));
  const foot = el("div", "", "card-foot");
  if (item.figma) {
    const b = el("button", "Preview design", "btn");
    b.onclick = () => {
      document.getElementById("viewer-title").textContent = item.title;
      frame.src = "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(item.figma);
      viewer.showModal();
    };
    foot.append(b);
  }
  if (item.link) {
    const a = el("a", "Open", "btn");
    a.href = item.link;
    a.target = "_blank";
    a.rel = "noopener";
    foot.append(a);
  }
  if (!item.figma && !item.link) foot.append(el("span", "Coming soon", "soon"));
  c.append(foot);
  return c;
}

PORTFOLIO.forEach(item => grid.append(card(item)));

["All", ...new Set(PORTFOLIO.map(i => i.category))].forEach(name => {
  const b = el("button", name);
  b.setAttribute("aria-pressed", name === "All");
  b.onclick = () => {
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    grid.querySelectorAll(".card").forEach(c => {
      c.hidden = name !== "All" && c.dataset.category !== name;
    });
  };
  filters.append(b);
});

viewer.addEventListener("close", () => { frame.src = "about:blank"; });

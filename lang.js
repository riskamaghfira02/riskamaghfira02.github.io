// Pengalih bahasa untuk semua halaman.
// Setiap teks ditulis dua kali: lang="en" dan lang="id". Hanya satu yang tampil.
(function () {
  var buttons = document.querySelectorAll(".langs button");
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[lang=en],[lang=id]").forEach(function (el) {
      if (el !== document.documentElement) el.hidden = el.getAttribute("lang") !== lang;
    });
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  buttons.forEach(function (b) { b.addEventListener("click", function () { apply(b.dataset.lang); }); });
  var wanted = new URLSearchParams(location.search).get("lang");
  if (!wanted) { try { wanted = localStorage.getItem("lang"); } catch (e) {} }
  if (!wanted) wanted = (navigator.language || "").toLowerCase().indexOf("id") === 0 ? "id" : "en";
  apply(wanted === "id" ? "id" : "en");
})();

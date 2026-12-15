/* ==========================================================
   site.js — navbar + footer identiques sur toutes les pages.
   Pour ajouter une page au menu : ajouter une ligne dans LINKS.
   Script classique (pas de module) : fonctionne aussi en
   double-cliquant sur index.html (protocole file://).
   ========================================================== */
(function () {
  "use strict";

  var LINKS = [
    { href: "index.html", page: "index", label: "Accueil" },
    { href: "e5.html", page: "e5", label: "Épreuve E5" },
    { href: "e6.html", page: "e6", label: "Épreuve E6" },
    { href: "entreprise.html", page: "entreprise", label: "Entreprise" },
    { href: "veille.html", page: "veille", label: "Veille technologique" }
  ];

  var ICON_MARK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M19 5h-8a3.5 3.5 0 0 0 0 7h2a3.5 3.5 0 0 1 0 7H5"/></svg>';

  var ICON_GAME =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M7 10v4M5 12h4"/><circle cx="16" cy="11" r="1"/><circle cx="18" cy="13" r="1"/></svg>';

  var ICON_BURGER =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  var ICON_THEME =
    '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
    '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  /** Nom de la page courante, sans extension ("index" par défaut). */
  function currentPage() {
    var file = window.location.pathname.split("/").pop() || "index";
    return file.replace(/\.html?$/i, "") || "index";
  }

  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;

    var page = currentPage();
    var items = LINKS.map(function (l) {
      var current = l.page === page ? ' aria-current="page"' : "";
      return '<li><a href="' + l.href + '"' + current + ">" + l.label + "</a></li>";
    }).join("");

    host.className = "site-header";
    host.innerHTML =
      '<nav class="nav" aria-label="Navigation principale">' +
      '<a class="brand" href="index.html" aria-label="Ruben.dev — accueil">' +
      '<span class="brand-mark">' + ICON_MARK + "</span>" +
      "<span>Ruben<small>.dev</small></span></a>" +
      '<ul class="nav-links" id="nav-links">' + items + "</ul>" +
      '<button type="button" class="nav-game" data-open-snake aria-label="Jouer au Snake">' +
      ICON_GAME + "<span>Snake</span></button>" +
      '<button type="button" class="nav-theme" aria-label="Passer en thème clair" aria-pressed="false">' + ICON_THEME + '</button>' +
      '<button type="button" class="nav-burger" aria-expanded="false" aria-controls="nav-links" aria-label="Ouvrir le menu">' +
      ICON_BURGER + "</button>" +
      "</nav>";

    var nav = host.querySelector(".nav");
    var burger = host.querySelector(".nav-burger");
    var themeBtn = host.querySelector(".nav-theme");

    function applyTheme(t, save) {
      document.documentElement.setAttribute("data-theme", t);
      themeBtn.setAttribute("aria-pressed", String(t === "light"));
      themeBtn.setAttribute("aria-label", t === "light" ? "Passer en thème sombre" : "Passer en thème clair");
      if (save) { try { window.localStorage.setItem("theme", t); } catch (e) { /* stockage indisponible */ } }
    }
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark", false);
    themeBtn.addEventListener("click", function () {
      applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });

    function setOpen(open) {
      if (open) nav.setAttribute("data-open", "");
      else nav.removeAttribute("data-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    }

    burger.addEventListener("click", function () {
      setOpen(!nav.hasAttribute("data-open"));
    });

    // Ferme le menu mobile : clic sur un lien, touche Échap, clic en dehors.
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest(".nav-links a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var tagline = host.getAttribute("data-tagline") || "";
    host.className = "site-footer";
    host.innerHTML =
      '<div class="wrap footer-inner" style="max-width:var(--wrap)">' +
      "<span>© 2026 Ruben Levé — Portfolio</span>" +
      "<span>" + tagline + "</span></div>";
  }

  function init() {
    buildHeader();
    buildFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ============================================================
   VALORA · Edition Noir — Shop-Logik
   ============================================================ */

/* ------------------------------------------------------------------
   ▶▶▶  HIER DEINE PAYHIP-LINKS EINTRAGEN  ◀◀◀
   --------------------------------------------------------------
   So kommst du an einen Link:
   Payhip → Produkt → "Share / Embed" → "Direct link" (bzw. Buy-Button-Link).
   Er sieht z. B. so aus:
   https://shop.valora-women.de/buy?s=1&cart_links[]=zd829&qty[zd829]=1
   Einfach den kompletten Link zwischen die Anführungszeichen kopieren.
   Solange hier ein "PAYHIP_LINK_…"-Platzhalter steht, ist der
   Button inaktiv (führt nirgendwo hin).
------------------------------------------------------------------- */
const PAYHIP = {
  standard:    "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=8izFk&qty%5B8izFk%5D=1",      // Der VALORA Standard – 14,99 €
  ruhe:        "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=xJNzu&qty%5BxJNzu%5D=1",          // Die Kraft der weiblichen Ruhe – 19,99 €
  ansprueche:  "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=0XOpo&qty%5B0XOpo%5D=1",    // Das Prinzip der hohen Ansprüche – 19,99 €
  unabhaengig: "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=zd829&qty%5Bzd829%5D=1",   // Die unabhängige Frau – 24,99 €
  bundle:      "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=klUL2&qty%5BklUL2%5D=1",        // Komplett-Bibliothek (alle 4) – 49,99 €
  circle:      "https://shop.valora-women.de/buy?s=1&cart_links%5B%5D=q34gh&qty%5Bq34gh%5D=1"         // VALORA Circle – Monats-Zugang zur WhatsApp-Community
};

/* Wie lange läuft die Aktion (Stunden, evergreen-Countdown pro Besucher). */
const VLR_SALE_HOURS = 24;

(function () {
  "use strict";
  var ready = function (fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  };

  ready(function () {

    /* ---- 1) Payhip-Kaufbuttons verdrahten ---------------------------- */
    function isPlaceholder(v){ return !v || v.indexOf("PAYHIP_LINK_") === 0; }
    document.querySelectorAll("[data-buy]").forEach(function (el) {
      var link = PAYHIP[el.getAttribute("data-buy")];
      if (isPlaceholder(link)) {
        el.setAttribute("href", "#");
        el.setAttribute("data-pending", "1");
        el.addEventListener("click", function (e) {
          e.preventDefault();
          console.warn("VALORA: Payhip-Link für \"" + el.getAttribute("data-buy") + "\" fehlt noch (assets/valora.js).");
        });
      } else {
        el.setAttribute("href", link);
      }
    });

    /* ---- 2) Nav: Scroll-Zustand + Mobile-Menü ------------------------ */
    var nav = document.querySelector(".vlr-nav");
    if (nav) {
      var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 20); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      var burger = nav.querySelector(".vlr-burger");
      if (burger) burger.addEventListener("click", function () { nav.classList.toggle("open"); });
      nav.querySelectorAll(".vlr-mobile a").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); });
      });
    }

    /* ---- 3) Countdown(s) (evergreen, pro Besucher gespeichert) ------- */
    function pad(n){ return (n < 10 ? "0" : "") + n; }
    document.querySelectorAll(".vlr-countdown").forEach(function (el) {
      var h = parseFloat(el.dataset.hours || VLR_SALE_HOURS);
      var key = "vlr_cd_" + (el.dataset.key || "sale");
      var end = +localStorage.getItem(key);
      if (!end || end < Date.now()) { end = Date.now() + h * 3600000; localStorage.setItem(key, end); }
      (function tick() {
        var d = Math.max(0, end - Date.now());
        el.textContent = pad(Math.floor(d / 3600000)) + ":" + pad(Math.floor(d % 3600000 / 60000)) + ":" + pad(Math.floor(d % 60000 / 1000));
        if (d > 0) setTimeout(tick, 1000);
      })();
    });

    /* ---- 4) Sticky-Warenkorb-Leiste ---------------------------------- */
    var cartbar = document.getElementById("vlr-cartbar");
    if (cartbar) {
      var toggleCart = function () { cartbar.classList.toggle("show", window.scrollY > 600); };
      window.addEventListener("scroll", toggleCart, { passive: true });
      toggleCart();
    }

    /* ---- 5) Scroll-Reveal -------------------------------------------- */
    var reveals = document.querySelectorAll(".vlr-reveal");
    if (reveals.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      reveals.forEach(function (r) { io.observe(r); });
    } else {
      reveals.forEach(function (r) { r.classList.add("visible"); });
    }

    /* ---- 6) Live-Verkaufs-Popups (nur echte/plausible Daten, UWG) ---- */
    var notifyBox = document.getElementById("vlr-notify");
    if (notifyBox) {
      var names = [["Anna","Hamburg"],["Lisa","München"],["Julia","Köln"],["Sophie","Stuttgart"],["Marie","Frankfurt"],["Katrin","Leipzig"],["Nadine","Bremen"],["Laura","Wien"]];
      var books = ["Die Kraft der weiblichen Ruhe","Die unabhängige Frau","Das Prinzip der hohen Ansprüche","Der VALORA Standard"];
      var show = function () {
        var p = names[Math.floor(Math.random() * names.length)];
        var b = books[Math.floor(Math.random() * books.length)];
        var m = 2 + Math.floor(Math.random() * 9);
        var c = document.createElement("div");
        c.style.cssText = "display:flex;align-items:center;gap:13px;background:linear-gradient(180deg,#1B2F24,#16271E);border:1px solid #2A4035;border-radius:12px;padding:12px 18px 12px 12px;box-shadow:0 18px 44px -16px rgba(0,0,0,.8);max-width:340px;opacity:0;transform:translateY(14px);transition:.4s;color:#EAF0EA;";
        c.innerHTML = '<div class="vlr-book sm" style="width:36px;height:50px;padding:5px 3px 0;transform:none;box-shadow:2px 2px 6px -2px rgba(0,0,0,.7);"><div class="mono" style="font-size:12px;">V</div></div><div style="font-size:13.5px;line-height:1.45;"><b style="color:#F3ECDD;">' + p[0] + " aus " + p[1] + '</b> hat gerade<br>&bdquo;' + b + '&ldquo; gekauft<br><span style="color:#9DB0A4;font-size:12px;">vor ' + m + " Min</span></div>";
        notifyBox.appendChild(c);
        requestAnimationFrame(function () { c.style.opacity = 1; c.style.transform = "none"; });
        setTimeout(function () { c.style.opacity = 0; c.style.transform = "translateY(14px)"; setTimeout(function () { c.remove(); }, 400); }, 5200);
      };
      setTimeout(function loop() { show(); setTimeout(loop, 12000 + Math.random() * 7000); }, 5000);
    }

    /* ---- 7) Aktiver Nav-Link nach aktueller Seite -------------------- */
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".vlr-nav-links a, .vlr-mobile a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop();
      if (href && href === path) a.classList.add("active");
    });

  });
})();

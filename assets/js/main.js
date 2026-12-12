/* kshitijpoudel.com.np — small progressive enhancements. The site works without this file. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* Local time in Kathmandu, shown in the top ribbon. */
  var clock = document.querySelector("[data-ktm]");
  if (clock && window.Intl && Intl.DateTimeFormat) {
    try {
      var fmt = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kathmandu"
      });
      var time = document.createElement("time");
      var paint = function () {
        var now = new Date();
        time.textContent = fmt.format(now);
        time.setAttribute("datetime", now.toISOString());
      };
      paint();
      clock.textContent = "It’s ";
      clock.appendChild(time);
      clock.appendChild(document.createTextNode(" in Kathmandu."));
      setInterval(paint, 30000);
    } catch (e) { /* leave the static fallback text in place */ }
  }

  /* Hairline under the sticky nav once the page scrolls. */
  var nav = document.querySelector(".nav");
  if (nav) {
    var stuck = function () { nav.classList.toggle("is-stuck", window.scrollY > 40); };
    stuck();
    window.addEventListener("scroll", stuck, { passive: true });
  }

  /* Mobile menu. */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 834px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* Gentle reveal as sections scroll into view. */
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (items.length && "IntersectionObserver" in window && !calm) {
    var fold = window.innerHeight;
    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < fold * 0.92) el.classList.add("is-in");
    });
    root.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) {
      if (!el.classList.contains("is-in")) io.observe(el);
    });
  }

  /* Print button on the CV page. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-print]"), function (btn) {
    btn.addEventListener("click", function () { window.print(); });
  });

  /* Keep the copyright year current. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();

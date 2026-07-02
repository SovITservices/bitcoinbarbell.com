/* Sound Health — tiny enhancement layer. No dependencies. */
(function () {
  "use strict";

  document.documentElement.classList.add("js"); // gates reveal-hiding styles

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Ticker marquee: duplicate content for a seamless loop, then start.
     Reduced-motion users keep the static row (CSS disables the animation). */
  var track = document.querySelector(".ticker-track");
  if (track && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    var base = track.innerHTML;
    var w = track.scrollWidth || 1;
    // Even number of copies, wide enough that -50% loops seamlessly at any viewport.
    var n = Math.max(2, 2 * Math.ceil(window.innerWidth / w));
    track.innerHTML = base.repeat(n);
    track.classList.add("ready");
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Click-to-load YouTube facade (privacy-enhanced embed) */
  var facade = document.getElementById("film-facade");
  if (facade) {
    facade.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/sBmaYKG_NBw?autoplay=1";
      iframe.title = "SOUND HEALTH Villas and GYM — filmed by B1GGS";
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      facade.replaceChildren(iframe);
    }, { once: true });
  }

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

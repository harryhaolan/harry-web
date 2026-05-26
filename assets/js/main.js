/* ============================================================
   Harry Zeng — Haoyao Corporation
   ============================================================ */
(function () {
    "use strict";

    const nav = document.getElementById("nav");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");

    /* ---- mobile menu ---- */
    if (toggle && menu) {
        toggle.addEventListener("click", () => {
            const open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(open));
        });
        menu.querySelectorAll(".nav__link").forEach((link) =>
            link.addEventListener("click", () => {
                nav.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            })
        );
    }

    /* ---- handwritten signature: start drawing once the font is ready ---- */
    const startWriting = () => document.body.classList.add("is-writing");
    if (document.querySelector(".signature")) {
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(startWriting);
            setTimeout(startWriting, 1500); // fallback if fonts hang
        } else {
            startWriting();
        }
    }

    /* ---- nav background on scroll ---- */
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ---- scroll reveal ---- */
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        // stagger siblings slightly for an editorial cascade
                        entry.target.style.transitionDelay = (i % 4) * 80 + "ms";
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---- active section in nav ---- */
    const links = Array.from(document.querySelectorAll(".nav__link"));
    const sections = links
        .map((l) => document.querySelector(l.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = "#" + entry.target.id;
                        links.forEach((l) =>
                            l.classList.toggle("is-active", l.getAttribute("href") === id)
                        );
                    }
                });
            },
            { threshold: 0.5 }
        );
        sections.forEach((s) => spy.observe(s));
    }

    /* ---- year ---- */
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();

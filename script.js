/* =========================================================
   Andrea — Arte Natural
   Script: WhatsApp CTAs, reveal on scroll, falling petals
   ========================================================= */

(function () {
    "use strict";

    const WA_NUMBER = "5493584406223"; // +54 9 3584 406223

    /* ---------- WhatsApp buttons ---------- */
    function buildWhatsAppUrl(productName) {
        const msg = productName
            ? `Hola Andrea, me gustaría encargar el ${productName}.`
            : "Hola Andrea, me gustaría hacerte una consulta.";
        return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    document.querySelectorAll("[data-whatsapp]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest("[data-product]");
            const productName = card ? card.getAttribute("data-product") : null;
            window.open(buildWhatsAppUrl(productName), "_blank", "noopener");
        });
    });

    /* ---------- Current year in footer ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Reveal on scroll ---------- */
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveals = document.querySelectorAll(".reveal");

    if (prefersReducedMotion) {
        reveals.forEach((el) => el.classList.add("is-visible"));
    } else if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const delay = parseInt(el.getAttribute("data-delay") || "0", 10);
                    setTimeout(() => el.classList.add("is-visible"), delay);
                    io.unobserve(el);
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
        );
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("is-visible"));
    }

    /* ---------- Falling petals in hero ---------- */
    // Lightweight, pure-DOM, no library. ~18 petals, randomized drift/duration.
    if (!prefersReducedMotion) {
        const container = document.querySelector(".petals");
        if (container) {
            const shapes = [
                // straw-flower silhouette
                `<svg viewBox="0 0 40 40" width="100%" height="100%">
                    <g fill="currentColor">
                        <ellipse cx="20" cy="10" rx="3.5" ry="7"/>
                        <ellipse cx="20" cy="30" rx="3.5" ry="7"/>
                        <ellipse cx="10" cy="20" rx="7" ry="3.5"/>
                        <ellipse cx="30" cy="20" rx="7" ry="3.5"/>
                        <g transform="rotate(45 20 20)">
                            <ellipse cx="20" cy="10" rx="3" ry="6"/>
                            <ellipse cx="20" cy="30" rx="3" ry="6"/>
                            <ellipse cx="10" cy="20" rx="6" ry="3"/>
                            <ellipse cx="30" cy="20" rx="6" ry="3"/>
                        </g>
                    </g>
                </svg>`,
                // simple leaf
                `<svg viewBox="0 0 40 60" width="100%" height="100%">
                    <path d="M20 2 C 6 18, 6 42, 20 58 C 34 42, 34 18, 20 2 Z" fill="currentColor"/>
                </svg>`,
                // tiny gypsophila cluster
                `<svg viewBox="0 0 40 40" width="100%" height="100%">
                    <g fill="currentColor">
                        <circle cx="12" cy="14" r="2"/>
                        <circle cx="26" cy="10" r="1.6"/>
                        <circle cx="20" cy="22" r="2.2"/>
                        <circle cx="30" cy="24" r="1.6"/>
                        <circle cx="14" cy="28" r="1.6"/>
                        <circle cx="26" cy="32" r="1.4"/>
                    </g>
                </svg>`
            ];

            const colorClasses = ["", "p-leaf", "p-gold", "p-rose"];

            const TOTAL = window.matchMedia("(max-width: 640px)").matches ? 10 : 18;

            for (let i = 0; i < TOTAL; i++) {
                const p = document.createElement("span");
                p.className = "petal " + colorClasses[i % colorClasses.length];

                const size = 12 + Math.random() * 18;
                const left = Math.random() * 100;
                const duration = 10 + Math.random() * 12; // 10s – 22s
                const delay = -Math.random() * duration;
                const drift = (Math.random() * 120 - 60).toFixed(0) + "px";
                const spin = (Math.random() * 720 - 360).toFixed(0) + "deg";
                const opacity = 0.45 + Math.random() * 0.35;

                p.style.left = left + "%";
                p.style.width = size + "px";
                p.style.height = size + "px";
                p.style.animationDuration = duration + "s";
                p.style.animationDelay = delay + "s";
                p.style.setProperty("--drift", drift);
                p.style.setProperty("--spin", spin);
                p.style.setProperty("--max-opacity", opacity);

                p.innerHTML = shapes[i % shapes.length];
                container.appendChild(p);
            }
        }
    }
})();

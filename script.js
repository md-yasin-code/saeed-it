/* SAEED IT — lightweight interactions and progressive enhancement */
(() => {
    "use strict";

    const init = () => {
        const loading = document.getElementById("loading");
        if (loading) {
            let loadingHidden = false;
            const loaderStartedAt = performance.now();
            const minimumVisibleTime = 850;
            const hideLoading = () => {
                if (loadingHidden) return;
                loadingHidden = true;
                const elapsed = performance.now() - loaderStartedAt;
                window.setTimeout(() => loading.classList.add("hidden"), Math.max(0, minimumVisibleTime - elapsed));
            };
            if (document.readyState === "complete") {
                hideLoading();
            } else {
                window.addEventListener("load", hideLoading, { once: true });
            }
            window.setTimeout(hideLoading, 4200);
        }

        const nextItShot = document.querySelector(".nextit-website-shot");
        if (nextItShot) {
            nextItShot.addEventListener("error", () => {
                const fallbackSrc = nextItShot.dataset.fallbackSrc;
                if (fallbackSrc && nextItShot.src !== fallbackSrc) nextItShot.src = fallbackSrc;
            }, { once: true });
        }


        // Persistent, accessible light/dark theme toggle.
        const themeToggle = document.getElementById("themeToggle");
        const themeColorMeta = document.getElementById("themeColorMeta");
        const applyTheme = (theme) => {
            const safeTheme = theme === "dark" ? "dark" : "light";
            document.documentElement.dataset.theme = safeTheme;
            if (themeToggle) {
                const isDark = safeTheme === "dark";
                themeToggle.setAttribute("aria-pressed", String(isDark));
                themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
                themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
                themeToggle.innerHTML = isDark
                    ? '<i class="fas fa-sun" aria-hidden="true"></i><span class="theme-toggle__label">Light</span>'
                    : '<i class="fas fa-moon" aria-hidden="true"></i><span class="theme-toggle__label">Dark</span>';
            }
            if (themeColorMeta) themeColorMeta.setAttribute("content", safeTheme === "dark" ? "#080e1c" : "#f5f7ff");
        };
        let initialTheme = "light";
        try { initialTheme = localStorage.getItem("saeed-it-theme") || "light"; } catch (_) { /* storage may be unavailable */ }
        applyTheme(initialTheme);
        if (themeToggle) {
            themeToggle.addEventListener("click", () => {
                const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
                applyTheme(nextTheme);
                try { localStorage.setItem("saeed-it-theme", nextTheme); } catch (_) { /* theme still works this session */ }
            });
        }

        const menuToggle = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");
        if (menuToggle && navLinks) {
            const closeMenu = () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
                menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
            };
            menuToggle.addEventListener("click", () => {
                const isOpen = navLinks.classList.toggle("active");
                menuToggle.setAttribute("aria-expanded", String(isOpen));
                menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
                menuToggle.innerHTML = isOpen
                    ? '<i class="fas fa-times" aria-hidden="true"></i>'
                    : '<i class="fas fa-bars" aria-hidden="true"></i>';
            });
            navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape") closeMenu();
            });
            window.addEventListener("resize", () => {
                if (window.innerWidth > 768) closeMenu();
            }, { passive: true });
        }

        const revealItems = document.querySelectorAll(".service-card, .product-card, .contact-card, .nextit-brand-card");
        if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("animated");
                        observer.unobserve(entry.target);
                    }
                });
            }, { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
            revealItems.forEach((item) => revealObserver.observe(item));
        } else {
            revealItems.forEach((item) => item.classList.add("animated"));
        }

        const header = document.querySelector("header");
        if (header) {
            let scrollQueued = false;
            const updateHeader = () => {
                header.classList.toggle("is-scrolled", window.scrollY > 24);
                scrollQueued = false;
            };
            window.addEventListener("scroll", () => {
                if (scrollQueued) return;
                scrollQueued = true;
                window.requestAnimationFrame(updateHeader);
            }, { passive: true });
            updateHeader();
        }

        const promo = document.getElementById("agencyPromo");
        const promoClose = document.getElementById("agencyPromoClose");
        const promoProgress = document.getElementById("agencyPromoProgress");
        if (promo && promoClose && promoProgress) {
            const duration = 3000;
            let remaining = duration;
            let startedAt = 0;
            let timeoutId = 0;
            let isPaused = false;
            let isVisible = false;
            let isClosed = false;

            const closePromo = () => {
                if (isClosed) return;
                isClosed = true;
                window.clearTimeout(timeoutId);
                promo.classList.remove("is-visible", "is-paused");
                promo.setAttribute("aria-hidden", "true");
            };
            const pausePromo = () => {
                if (!isVisible || isClosed || isPaused) return;
                isPaused = true;
                window.clearTimeout(timeoutId);
                remaining = Math.max(0, remaining - (performance.now() - startedAt));
                promo.classList.add("is-paused");
            };
            const resumePromo = () => {
                if (!isVisible || isClosed || !isPaused) return;
                isPaused = false;
                promo.classList.remove("is-paused");
                if (remaining <= 0) return closePromo();
                startedAt = performance.now();
                timeoutId = window.setTimeout(closePromo, remaining);
            };
            const showPromo = () => {
                if (isVisible || isClosed) return;
                isVisible = true;
                remaining = duration;
                promo.classList.add("is-visible");
                promo.setAttribute("aria-hidden", "false");
                promoProgress.style.animationDuration = duration + "ms";
                startedAt = performance.now();
                timeoutId = window.setTimeout(closePromo, duration);
            };

            promoClose.addEventListener("click", closePromo);
            promo.addEventListener("pointerdown", (event) => {
                pausePromo();
                if (typeof promo.setPointerCapture === "function") {
                    try { promo.setPointerCapture(event.pointerId); } catch (_) { /* capture may be unavailable */ }
                }
            });
            promo.addEventListener("pointerup", resumePromo);
            promo.addEventListener("pointercancel", resumePromo);
            promo.addEventListener("focusin", pausePromo);
            promo.addEventListener("focusout", (event) => {
                if (!promo.contains(event.relatedTarget)) resumePromo();
            });
            document.addEventListener("visibilitychange", () => {
                if (document.hidden) pausePromo();
                else resumePromo();
            });

            if (document.readyState === "complete") {
                window.setTimeout(showPromo, 100);
            } else {
                window.addEventListener("load", () => window.setTimeout(showPromo, 100), { once: true });
            }
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();

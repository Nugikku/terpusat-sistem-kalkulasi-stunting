"use client";

import { useEffect } from "react";

export default function ParallaxEffects() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const root = document.documentElement;
    root.setAttribute("data-8b-live", "");

    // 1. Smooth mouse-wheel scroll (khusus fine pointer / desktop)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let lastTime = 0;
    let wheelRunning = false;

    function hasScrollableParent(node, deltaY) {
      let el = node;
      while (el && el !== document.body && el !== document.documentElement) {
        if (el instanceof HTMLElement) {
          const style = window.getComputedStyle(el);
          if (
            /(auto|scroll)/.test(style.overflowY) &&
            el.scrollHeight > el.clientHeight
          ) {
            if (
              deltaY > 0
                ? el.scrollTop + el.clientHeight < el.scrollHeight - 1
                : el.scrollTop > 0
            ) {
              return true;
            }
          }
          if (el.getAttribute("role") === "dialog") return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    function stepWheel(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      currentY += (targetY - currentY) * (1 - Math.exp(-5.3 * dt));
      if (Math.abs(targetY - currentY) < 0.5) currentY = targetY;
      window.scrollTo({ top: currentY, behavior: "instant" });
      if (currentY !== targetY) {
        window.requestAnimationFrame(stepWheel);
      } else {
        wheelRunning = false;
      }
    }

    function onWheel(event) {
      if (
        !isFinePointer ||
        event.ctrlKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        hasScrollableParent(event.target, event.deltaY)
      ) {
        return;
      }
      event.preventDefault();
      if (!wheelRunning) {
        targetY = window.scrollY;
        currentY = window.scrollY;
      }
      const unit =
        event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetY = Math.max(0, Math.min(maxScroll, targetY + event.deltaY * unit * 0.95));
      if (!wheelRunning) {
        wheelRunning = true;
        lastTime = performance.now();
        window.requestAnimationFrame(stepWheel);
      }
    }

    if (isFinePointer) {
      window.addEventListener("wheel", onWheel, { passive: false });
    }

    // 2. Measure safe relative center offsets (container wajib position: relative!)
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    function measurePile(containerSelector, itemSelector, prefix) {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const items = Array.from(container.querySelectorAll(itemSelector));
      const cRect = container.getBoundingClientRect();
      const cx = cRect.width / 2;
      const cy = cRect.height / 2;

      items.forEach((item, index) => {
        // Baca posisi layout asli dari offsetLeft/offsetTop terhadap container yang position: relative
        const ix = item.offsetLeft + item.offsetWidth / 2;
        const iy = item.offsetTop + item.offsetHeight / 2;
        const rawX = cx - ix;
        const rawY = cy - iy;

        // Batasi agar kartu tidak pernah melompat keluar dari section-nya
        const safeX = clamp(rawX, -180, 180);
        const safeY = clamp(rawY, -100, 100);

        item.style.setProperty(`--${prefix}-x`, `${safeX.toFixed(1)}px`);
        item.style.setProperty(`--${prefix}-y`, `${safeY.toFixed(1)}px`);
        item.style.setProperty("--i", String(index));
        const rotList = [-10, 8, -7, 9];
        item.style.setProperty(`--${prefix}-rot`, `${rotList[index % rotList.length]}deg`);
      });
    }

    function measureAll() {
      measurePile("#panduan-gizi .nutrition-cards", ".nutrition-item", "making");
      measurePile("#kontak .contacts-grid", ".contact-card", "fees");
      const glossaryItems = Array.from(
        document.querySelectorAll("#istilah-medis .glossary-card")
      );
      glossaryItems.forEach((el, i) => {
        el.style.setProperty("--i", String(i % 4));
      });
    }

    measureAll();
    const resizeObs = new ResizeObserver(measureAll);
    resizeObs.observe(document.body);

    // 3. Trigger data-8b-motion="swell" / "press" saat masuk viewport
    const motionNodes = Array.from(
      document.querySelectorAll("[data-8b-motion]")
    );
    const pending = motionNodes.map((el) => ({
      el,
      at: Number(el.getAttribute("data-8b-enter") || 88) / 100,
      done: false,
    }));

    function checkReveal() {
      const vh = window.innerHeight || 800;
      pending.forEach((item) => {
        if (item.done) return;
        const rect = item.el.getBoundingClientRect();
        if (rect.top <= vh * item.at) {
          item.el.classList.add("is-in");
          item.done = true;
        }
      });
    }

    // 4. Scroll-progress driven animations (responsif desktop, tablet, dan mobile)
    const heroPhoto = document.querySelector(".hero-photo");
    const nutritionPhoto = document.querySelector(".nutrition-photo");
    const nutritionGrid = document.querySelector("#panduan-gizi .nutrition-cards");
    const nutritionCards = Array.from(
      document.querySelectorAll("#panduan-gizi .nutrition-item")
    );
    const contactGrid = document.querySelector("#kontak .contacts-grid");
    const contactCards = Array.from(
      document.querySelectorAll("#kontak .contact-card")
    );

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    let scrollQueued = false;
    function updateScrollScenes() {
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1200;
      const isDesktop = vw > 860;

      // Hero photo drift (skala lebih halus di mobile)
      if (heroPhoto) {
        const p = clamp01(window.scrollY / Math.max(1, vh));
        const maxDrift = isDesktop ? -34 : -16;
        heroPhoto.style.objectPosition = `${(p * 12).toFixed(1)}% ${(p * 26).toFixed(1)}%`;
        heroPhoto.style.transform = `translate3d(0, ${(p * maxDrift).toFixed(1)}px, 0) scale(${(1.04 + p * 0.04).toFixed(3)})`;
      }

      // Nutrition photo subtle parallax drift
      if (nutritionPhoto && nutritionPhoto.parentElement) {
        const rect = nutritionPhoto.parentElement.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - vh / 2;
        const speed = isDesktop ? -0.08 : -0.04;
        const limit = isDesktop ? 28 : 14;
        const shift = clamp(center * speed, -limit, limit);
        nutritionPhoto.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.05)`;
      }

      // Panduan gizi: di desktop menyebar perlahan dari tengah, di tablet/mobile naik & membesar lembut
      if (nutritionGrid) {
        nutritionCards.forEach((card, i) => {
          const rect = isDesktop
            ? nutritionGrid.getBoundingClientRect()
            : card.getBoundingClientRect();
          const start = vh * (isDesktop ? 1.02 - i * 0.02 : 1.0);
          const end = vh * (isDesktop ? 0.16 - i * 0.015 : 0.35);
          const raw = clamp01((start - rect.top) / Math.max(1, start - end));
          const t = 1 - Math.pow(1 - raw, 2);

          if (isDesktop) {
            const ox = parseFloat(card.style.getPropertyValue("--making-x") || "0");
            const oy = parseFloat(card.style.getPropertyValue("--making-y") || "0");
            const rot = parseFloat(card.style.getPropertyValue("--making-rot") || "0");
            const tx = ox * (1 - t);
            const ty = oy * (1 - t);
            const r = rot * (1 - t);
            const s = 0.72 + 0.28 * t;
            card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
          } else {
            const ty = 26 * (1 - t);
            const s = 0.94 + 0.06 * t;
            card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          }
        });
      }

      // Kontak Puskesmas: di desktop bergeser terbuka dari tengah, di tablet/mobile naik & membesar lembut
      if (contactGrid) {
        contactCards.forEach((card) => {
          const rect = isDesktop
            ? contactGrid.getBoundingClientRect()
            : card.getBoundingClientRect();
          const start = vh * 0.98;
          const end = vh * (isDesktop ? 0.48 : 0.64);
          const raw = clamp01((start - rect.top) / Math.max(1, start - end));
          const t = easeOutCubic(raw);

          if (isDesktop) {
            const ox = parseFloat(card.style.getPropertyValue("--fees-x") || "0");
            const oy = parseFloat(card.style.getPropertyValue("--fees-y") || "0");
            const tx = ox * (1 - t);
            const ty = oy * (1 - t);
            const s = 0.78 + 0.22 * t;
            card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          } else {
            const ty = 24 * (1 - t);
            const s = 0.95 + 0.05 * t;
            card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
          }
        });
      }

      checkReveal();
      scrollQueued = false;
    }

    function onScroll() {
      if (!scrollQueued) {
        scrollQueued = true;
        window.requestAnimationFrame(updateScrollScenes);
      }
    }

    updateScrollScenes();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      root.removeAttribute("data-8b-live");
      resizeObs.disconnect();
      if (isFinePointer) {
        window.removeEventListener("wheel", onWheel);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

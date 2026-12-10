// ARVIQUE — interaction layer. Vanilla JS, no dependencies, respects reduced motion.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Lighter mode for phones and low-memory devices: no particle canvas, no heavy blur layers.
  const lite = !fine || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  if (lite) document.documentElement.classList.add("lite");

  // Pause CSS animations that are off-screen so they cost nothing.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "120px" });
    document.querySelectorAll(".hero, .slide, .marquee, .bento, .wave, .manifesto").forEach((el) => io.observe(el));
  }

  // 1. Scroll progress bar + header state
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);
  const header = document.querySelector(".site-header");
  const heroEl = document.querySelector(".hero");
  const cosmos = document.querySelector(".cosmos");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight || 1;
      bar.style.transform = `scaleX(${Math.min(1, h.scrollTop / max)})`;
      if (header) header.classList.toggle("scrolled", h.scrollTop > 40);
      if (heroEl && !lite) heroEl.style.setProperty("--sy", Math.min(h.scrollTop, 900));
      if (cosmos && !lite) cosmos.style.setProperty("--cs", h.scrollTop);
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. Staggered reveal (delay removed after reveal so hover stays instant)
  document.querySelectorAll(".bento-tile.reveal, .project-card.reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    setTimeout(() => { el.style.transitionDelay = "0ms"; }, 1800 + i * 90);
  });

  // 2b. Process: scroll-guided progress line + active steps
  const steps = document.querySelector(".process-steps");
  if (steps) {
    const items = [...steps.querySelectorAll(".step")];
    const upd = () => {
      const r = steps.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.78 - r.top) / Math.max(r.height, vh * 0.45)));
      steps.style.setProperty("--p", p.toFixed(3));
      items.forEach((it, i) => it.classList.toggle("is-active", p >= i / items.length + 0.04));
    };
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    upd();
  }

  // 2c. Bento spotlight follows the cursor
  if (fine) {
    document.querySelectorAll(".bento-tile").forEach((t) => {
      t.addEventListener("pointermove", (e) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--sx", e.clientX - r.left + "px");
        t.style.setProperty("--sy", e.clientY - r.top + "px");
      });
    });
  }

  // 2d. Project carousel (native scroll-snap + buttons, dots, keyboard)
  const stage = document.querySelector(".stage");
  if (stage) {
    const sl = stage.querySelector(".slides");
    const n = sl.children.length;
    const dots = [...stage.querySelectorAll(".st-dot")];
    const count = stage.querySelector(".st-count");
    const prev = stage.querySelector(".st-prev"), next = stage.querySelector(".st-next");
    let idx = 0;
    const paint = () => {
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
      count.textContent = String(idx + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
      prev.disabled = idx === 0; next.disabled = idx === n - 1;
    };
    const go = (i) => sl.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * sl.clientWidth, behavior: reduce ? "auto" : "smooth" });
    sl.addEventListener("scroll", () => {
      const i = Math.round(sl.scrollLeft / sl.clientWidth);
      if (i !== idx) { idx = i; paint(); }
    }, { passive: true });
    prev.addEventListener("click", () => go(idx - 1));
    next.addEventListener("click", () => go(idx + 1));
    sl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
    });
    addEventListener("resize", () => go(idx));
    paint();
    // depth parallax inside each scene
    if (fine && !reduce) {
      sl.querySelectorAll(".slide").forEach((sd) => {
        sd.addEventListener("pointermove", (e) => {
          const r = sd.getBoundingClientRect();
          sd.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
          sd.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
        });
        sd.addEventListener("pointerleave", () => { sd.style.setProperty("--mx", 0); sd.style.setProperty("--my", 0); });
      });
    }
  }

  if (reduce) return;

  // 3. Hero particle field (pauses when off-screen or tab hidden)
  const hero = document.querySelector(".hero");
  const cv = document.querySelector(".hero-canvas");
  if (hero && cv && cv.getContext && !lite) {
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, parts = [], raf = 0, visible = true;
    const mouse = { x: -999, y: -999 };
    let rgb = "170,154,255";
    const readColor = () => { rgb = getComputedStyle(document.documentElement).getPropertyValue("--particle").trim() || rgb; };
    readColor();
    new MutationObserver(readColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const size = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 15000));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.3 + 0.4
      }));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 130 && d > 0) { p.x += (dx / d) * (130 - d) * 0.03; p.y += (dy / d) * (130 - d) * 0.03; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(${rgb},.65)`; ctx.fill();
      }
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 115) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - d / 115) * 0.24})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    size();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(size, 150); });
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    hero.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    start();
  }

  // 4. Hero 3D parallax (mouse position drives layered depth)
  const art = hero;
  if (hero && art && fine) {
    let tx = 0, ty = 0, cx = 0, cy = 0, run = false;
    const loop = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      art.style.setProperty("--mx", cx.toFixed(3));
      art.style.setProperty("--my", cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) requestAnimationFrame(loop);
      else run = false;
    };
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!run) { run = true; requestAnimationFrame(loop); }
    });
    hero.addEventListener("pointerleave", () => {
      tx = ty = 0;
      if (!run) { run = true; requestAnimationFrame(loop); }
    });
  }

  // 5. Project card 3D tilt with light glare
  if (fine) {
    document.querySelectorAll(".project-card").forEach((card) => {
      const vis = card.querySelector(".project-visual");
      if (!vis) return;
      card.addEventListener("pointermove", (e) => {
        const r = vis.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        vis.style.transform = `perspective(900px) rotateY(${((x - 0.5) * 9).toFixed(2)}deg) rotateX(${((0.5 - y) * 9).toFixed(2)}deg) scale(1.015)`;
        vis.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        vis.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", () => { vis.style.transform = ""; });
    });
  }
})();

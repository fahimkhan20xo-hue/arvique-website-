// ARVIQUE — background video layer.
// Each scene shows a still poster first; the matching looping video fades in once it is really playing.
// Only videos that are on screen are loaded and played. Opt out with ?still in the address.
(() => {
  const vids = [...document.querySelectorAll("video.scene-vid")];
  if (!vids.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = navigator.connection || {};
  if (reduce || conn.saveData || /[?&]still\b/.test(location.search)) return;

  const small = matchMedia("(max-width: 700px)").matches;
  const visible = new Set();

  const attach = (v) => {
    if (v.dataset.ready) return;
    v.dataset.ready = "1";
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.addEventListener("playing", () => {
      v.classList.add("on");
      if (v.parentElement) v.parentElement.classList.add("vid-on");
    }, { once: true });
    v.addEventListener("error", () => {
      v.classList.remove("on");
      if (v.parentElement) v.parentElement.classList.remove("vid-on");
      v.removeAttribute("src");
      v.load();
    });
    v.src = small ? v.dataset.m : v.dataset.d;
  };

  const play = (v) => {
    attach(v);
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { visible.add(v); if (!document.hidden) play(v); }
      else { visible.delete(v); v.pause(); }
    });
  }, { threshold: 0.3 });

  document.addEventListener("visibilitychange", () => {
    vids.forEach((v) => (document.hidden ? v.pause() : visible.has(v) && play(v)));
  });

  // Let the poster paint first so the page loads fast, then start the videos.
  const start = () => vids.forEach((v) => io.observe(v));
  if (document.readyState === "complete") setTimeout(start, 150);
  else addEventListener("load", () => setTimeout(start, 150), { once: true });
})();

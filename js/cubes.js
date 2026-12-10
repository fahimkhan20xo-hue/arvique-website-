// ARVIQUE — 3D cubes that stand on the hero sphere.
// The sphere sits at a fixed spot inside the video frame, so we only have to map that spot to screen pixels
// (the same cover and object-position maths the browser uses) whenever the hero changes size.
// On narrow screens the picture is also nudged sideways so the whole sphere and its cubes stay visible.
(() => {
  const bg = document.querySelector(".hero-bg");
  const cubes = bg && bg.querySelector(".hero-cubes");
  const vid = bg && bg.querySelector(".scene-vid");
  const img = bg && bg.querySelector(".scene-img");
  if (!cubes || !vid) return;

  const FW = 1280, FH = 732;                 // video frame size
  const SX = 0.736, SY = 0.523, SR = 0.127;  // sphere centre x, centre y (of frame height) and radius (of frame width)
  const base = (vid.style.objectPosition || "50% 50%").split(" ").map((v) => parseFloat(v) / 100);

  const layout = () => {
    const W = bg.offsetWidth, H = bg.offsetHeight;
    if (!W || !H) return;
    // the video element is 106% of the hero, centred (inset: -3%)
    const w = W * 1.06, h = H * 1.06, l = -W * 0.03, t = -H * 0.03;
    const k = Math.max(w / FW, h / FH);
    const rw = FW * k, rh = FH * k;
    const r = SR * rw, s = r * 0.3;

    let px = base[0];
    const py = base[1];
    if (rw > w + 1) {
      const natural = l + (w - rw) * px + SX * rw;                       // sphere centre x on screen
      const target = W <= 680 ? W * 0.5 : Math.min(natural, W - (r + s * 1.25 + 10));
      if (Math.abs(natural - target) > 0.5) px = Math.min(1, Math.max(0, px + (natural - target) / (rw - w)));
    }
    const pos = (px * 100).toFixed(2) + "% " + (py * 100).toFixed(2) + "%";
    vid.style.objectPosition = pos;
    if (img) img.style.objectPosition = pos;

    const ox = l + (w - rw) * px, oy = t + (h - rh) * py;
    cubes.style.setProperty("--cx", (ox + SX * rw).toFixed(1) + "px");
    cubes.style.setProperty("--cy", (oy + SY * rh).toFixed(1) + "px");
    cubes.style.setProperty("--cr", r.toFixed(1) + "px");
    cubes.style.setProperty("--s", s.toFixed(1) + "px");
  };

  layout();
  if ("ResizeObserver" in window) new ResizeObserver(layout).observe(bg);
  else addEventListener("resize", layout);
})();

(() => {
  const root = document.documentElement;

  // language
  const titles = JSON.parse(root.dataset.titles || "{}");
  const setLang = (l) => {
    root.dataset.lang = l;
    root.lang = l;
    if (titles[l]) document.title = titles[l];
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.set === l)));
    try { localStorage.setItem("ozars-lang", l); } catch (e) {}
  };
  let saved = null;
  try { saved = localStorage.getItem("ozars-lang"); } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get("lang");
  setLang(fromUrl === "tr" || fromUrl === "en" ? fromUrl : saved || ((navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : "en"));
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.set)));

  // nav background
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // reveal
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  // gallery arrows
  const gal = document.querySelector(".gallery");
  document.querySelectorAll("[data-gal]").forEach(b => b.addEventListener("click", () => {
    gal.scrollBy({ left: (gal.clientWidth * 0.8) * (b.dataset.gal === "next" ? 1 : -1), behavior: "smooth" });
  }));

  // starfield + embers
  const cv = document.querySelector(".hero canvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, stars = [], embers = [], dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round(W * H / 5200) }, () => ({
      x: Math.random() * W, y: Math.random() * H, s: Math.random() < .12 ? 2 : 1,
      a: .2 + Math.random() * .6, t: Math.random() * 6.28, v: .4 + Math.random() * 1.2
    }));
    embers = Array.from({ length: Math.round(W / 40) }, () => newEmber(true));
  };
  const newEmber = (init) => ({
    x: Math.random() * W, y: init ? Math.random() * H : H + 10,
    vy: .15 + Math.random() * .45, vx: (Math.random() - .5) * .2, s: Math.random() < .3 ? 3 : 2, a: .3 + Math.random() * .5
  });
  let last = 0, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(cv);
  const draw = (t) => {
    const dt = Math.min((t - last) / 16.7, 3); last = t;
    if (visible) {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        const a = s.a * (.65 + .35 * Math.sin(s.t + t * .001 * s.v));
        ctx.fillStyle = `rgba(255,236,226,${a})`;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s);
      }
      for (const e of embers) {
        e.y -= e.vy * dt; e.x += e.vx * dt + Math.sin((t * .001) + e.y * .02) * .15;
        if (e.y < -10) Object.assign(e, newEmber(false));
        const fade = Math.min(1, e.y / (H * .5));
        ctx.fillStyle = `rgba(255,${90 + (e.s * 20)},${80},${e.a * fade})`;
        ctx.fillRect(Math.round(e.x), Math.round(e.y), e.s, e.s);
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  size();
  addEventListener("resize", size);
  requestAnimationFrame(draw);
})();

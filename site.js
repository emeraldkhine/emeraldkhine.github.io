// Menu, footer year and inquiry form (all pages)
const menu = document.querySelector(".menu");
const nav = document.querySelector("#main-nav");
if (menu && nav) {
  const smallScreen = matchMedia("(max-width: 680px)");
  function updateMenu() {
    menu.hidden = !smallScreen.matches;
    menu.setAttribute("aria-expanded", "false");
    nav.toggleAttribute("data-collapsed", smallScreen.matches);
  }
  updateMenu();
  smallScreen.addEventListener("change", updateMenu);
  menu.addEventListener("click", () => {
    const closed = nav.toggleAttribute("data-collapsed");
    menu.setAttribute("aria-expanded", String(!closed));
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById("inquiry");
form?.addEventListener("submit", async event => {
  event.preventDefault();
  const status = document.getElementById("form-status");
  const submit = form.querySelector("button");
  submit.disabled = true;
  status.textContent = "Sending your inquiry…";
  try {
    const response = await fetch(form.action, { method: "POST", body: new URLSearchParams(new FormData(form)) });
    const result = await response.json();
    status.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    status.textContent = "We couldn’t send your inquiry. Please try again later.";
  } finally {
    submit.disabled = false;
  }
});

// Creative layer (pages with body.ek)
(() => {
  const body = document.body;
  if (!body.classList.contains("ek")) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  // Loader, once per visit
  const loader = document.querySelector(".ek-loader");
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem("ek-seen") === "1"; sessionStorage.setItem("ek-seen", "1"); } catch {}
    if (seen || calm) loader.remove();
    else setTimeout(() => { loader.classList.add("done"); setTimeout(() => loader.remove(), 1400); }, 1300);
  }

  // Split headings into words
  document.querySelectorAll(".ek-split").forEach(el => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.append(s); frag.append(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") walk(child);
      });
    };
    walk(el);
  });

  // Reveal on scroll
  const targets = document.querySelectorAll("[data-reveal], .ek-split, .ek-media, .ek-world");
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    targets.forEach(t => io.observe(t));
  } else targets.forEach(t => t.classList.add("is-in"));

  // Header turns solid after the hero
  const header = document.querySelector("header");
  const onScroll = () => header && header.classList.toggle("is-solid", scrollY > innerHeight * 0.6);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Rotating words
  document.querySelectorAll(".ek-rotator").forEach(r => {
    const items = [...r.children]; if (!items.length) return;
    let n = 0; items[0].classList.add("on");
    if (calm || items.length < 2) return;
    setInterval(() => {
      const cur = items[n]; cur.classList.remove("on"); cur.classList.add("off");
      setTimeout(() => cur.classList.remove("off"), 900);
      n = (n + 1) % items.length; items[n].classList.add("on");
    }, 2600);
  });

  // Count up numbers
  const counters = document.querySelectorAll("[data-count]");
  const fmt = v => Math.round(v).toLocaleString("en-US");
  const run = el => {
    const end = parseFloat(el.dataset.count); const t0 = performance.now(); const dur = 2200;
    const tick = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = fmt(end * (1 - Math.pow(1 - p, 4))) + (el.dataset.suffix || ""); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window && !calm) {
    const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } }), { threshold: 0.4 });
    counters.forEach(c => co.observe(c));
  }

  // Parallax
  const para = [...document.querySelectorAll("[data-speed]")];
  if (para.length && !calm) {
    let ticking = false;
    const update = () => {
      para.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0, ${(-c * parseFloat(el.dataset.speed) * 100).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // Reviews slider
  document.querySelectorAll("[data-slider]").forEach(wrap => {
    const track = wrap.querySelector(".ek-reviews"); if (!track) return;
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 20;
    wrap.querySelector("[data-prev]")?.addEventListener("click", () => track.scrollBy({ left: -step() }));
    wrap.querySelector("[data-next]")?.addEventListener("click", () => track.scrollBy({ left: step() }));
    if (calm) return;
    let hold = false;
    ["pointerenter", "focusin", "touchstart"].forEach(ev => track.addEventListener(ev, () => hold = true, { passive: true }));
    ["pointerleave", "focusout"].forEach(ev => track.addEventListener(ev, () => hold = false));
    setInterval(() => {
      if (hold) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step() });
    }, 6000);
  });

  if (calm || !fine) return;

  // Custom cursor
  const dot = document.createElement("div"); dot.className = "ek-cursor";
  const ring = document.createElement("div"); ring.className = "ek-cursor-ring";
  body.append(dot, ring);
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`; }, { passive: true });
  const loop = () => { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
  loop();
  document.querySelectorAll("a, button, input, textarea").forEach(el => {
    el.addEventListener("pointerenter", () => ring.classList.add("hover"));
    el.addEventListener("pointerleave", () => ring.classList.remove("hover"));
  });

  // Magnetic buttons
  document.querySelectorAll(".ek-btn").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("pointerleave", () => b.style.transform = "");
  });
})();

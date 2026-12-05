// Progressive enhancements: every CV section, link and download is already in HTML.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function preserveSectionWhenSwitchingLanguage() {
  document.querySelectorAll("[data-language]").forEach((link) => {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  });
}
preserveSectionWhenSwitchingLanguage();
window.addEventListener("hashchange", preserveSectionWhenSwitchingLanguage);

// Active section in the navigation.
if ("IntersectionObserver" in window) {
  const links = [...document.querySelectorAll("[data-nav]")];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((link) => {
          if (link.dataset.nav === entry.target.id)
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-18% 0px -67% 0px", threshold: 0 },
  );
  document
    .querySelectorAll("[data-section]")
    .forEach((section) => observer.observe(section));
}

// Close the mobile menu after choosing a section.
document.querySelectorAll(".menu-panel a").forEach((link) =>
  link.addEventListener("click", () => {
    link.closest("details").open = false;
  }),
);
document.addEventListener("click", (event) => {
  const menu = document.querySelector(".menu");
  if (menu?.open && !menu.contains(event.target)) menu.open = false;
});

// Reading progress bar.
const progress = document.querySelector(".progress");
let progressQueued = false;
function updateProgress() {
  progressQueued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress?.style.setProperty(
    "--progress",
    max > 0 ? Math.min(1, scrollY / max) : 0,
  );
}
addEventListener(
  "scroll",
  () => {
    if (!progressQueued) {
      progressQueued = true;
      requestAnimationFrame(updateProgress);
    }
  },
  { passive: true },
);
updateProgress();

// Reveal on scroll, with a small stagger between siblings.
const revealed = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const groups = new Map();
  revealed.forEach((el) => {
    const index = groups.get(el.parentElement) ?? 0;
    groups.set(el.parentElement, index + 1);
    el.style.setProperty("--delay", `${Math.min(index, 6) * 0.07}s`);
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  revealed.forEach((el) => io.observe(el));
} else revealed.forEach((el) => el.classList.add("in"));

// Rotating research interests in the hero.
const rotator = document.querySelector(".rotator");
if (rotator && !reduceMotion.matches) {
  const words = JSON.parse(rotator.dataset.words);
  let index = 0;
  setInterval(() => {
    if (document.hidden) return;
    rotator.classList.add("out");
    setTimeout(() => {
      index = (index + 1) % words.length;
      rotator.textContent = words[index];
      rotator.classList.remove("out");
    }, 350);
  }, 2800);
}

// Count-up numbers.
const counters = document.querySelectorAll("[data-count]");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io.unobserve(entry.target);
      const [, digits, suffix] =
        entry.target.dataset.count.match(/^(\d+)(.*)$/) || [];
      if (!digits) continue;
      const end = Number(digits);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1300);
        entry.target.textContent =
          Math.round(end * (1 - (1 - t) ** 3)) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  });
  counters.forEach((el) => io.observe(el));
}

// Spotlight that follows the pointer on cards.
document.querySelectorAll(".card, .mini").forEach((card) =>
  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  }),
);

// The digital twin: a small isometric city that grows, breathes, follows the
// pointer and is crossed by waves of data. Purely decorative.
function digitalTwin(canvas) {
  const ctx = canvas.getContext("2d");
  const N = 11;
  const hash = (i, j, k = 0) => {
    const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const cells = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const d = Math.hypot(i - (N - 1) / 2, j - (N - 1) / 2);
      const r = hash(i, j);
      const kind = r < 0.1 ? "park" : r < 0.17 ? "plaza" : "building";
      const centre = Math.exp(-(d * d) / (2 * (N / 3.4) ** 2));
      cells.push({
        i,
        j,
        kind,
        r,
        height: 0.25 + 2.9 * centre * (0.35 + 0.65 * hash(i, j, 1)),
        delay: d * 0.08 + hash(i, j, 2) * 0.25,
        lift: 0,
        glow: 0,
        wave: 0,
        landmark: kind === "building" && hash(i, j, 3) > 0.9,
      });
    }

  let colors = {};
  const hex = (value) => {
    const v = value.trim().replace("#", "");
    const full =
      v.length === 3
        ? v
            .split("")
            .map((c) => c + c)
            .join("")
        : v;
    return [0, 2, 4].map((k) => parseInt(full.slice(k, k + 2), 16));
  };
  function readColors() {
    const css = getComputedStyle(document.documentElement);
    for (const name of [
      "twin-top",
      "twin-left",
      "twin-right",
      "twin-ground",
      "twin-park",
      "tone-1",
      "tone-2",
      "tone-3",
      "rule",
    ])
      colors[name] = hex(css.getPropertyValue(`--${name}`) || "#888888");
  }
  const blend = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
  const mix = (a, b, t) =>
    `rgb(${blend(a, b, t).map(Math.round).join(",")})`;

  let w = 0,
    h = 0,
    tile = 0,
    ox = 0,
    oy = 0;
  function resize() {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = box.width;
    h = box.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    tile = Math.min((w * 0.86) / N, (h * 1.25) / N);
    ox = w / 2;
    oy = h / 2 - (N * tile) / 4 + tile * 0.9;
  }
  const P = (x, y, z) => [
    ox + ((x - y) * tile) / 2,
    oy + ((x + y) * tile) / 4 - z,
  ];
  const poly = (points, fill) => {
    ctx.beginPath();
    points.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  const pointer = { x: -99, y: -99, active: false };
  canvas.addEventListener("pointermove", (event) => {
    const box = canvas.getBoundingClientRect();
    const a = (event.clientX - box.left - ox) / (tile / 2);
    const b = (event.clientY - box.top - oy) / (tile / 4);
    pointer.x = (a + b) / 2;
    pointer.y = (b - a) / 2;
    pointer.active = true;
  });
  canvas.addEventListener("pointerleave", () => (pointer.active = false));
  canvas.addEventListener("click", () => {
    if (pointer.active) waves.push({ x: pointer.x, y: pointer.y, t: 0 });
  });

  const waves = [];
  let nextWave = 1.2;
  let last = performance.now();
  let clock = 0;
  let running = false;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    draw(dt);
    if (running) requestAnimationFrame(frame);
  }

  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    if (clock > nextWave) {
      const c = cells[Math.floor(Math.random() * cells.length)];
      waves.push({ x: c.i + 0.5, y: c.j + 0.5, t: 0 });
      nextWave = clock + 2.4 + Math.random() * 1.6;
    }
    for (const wave of waves) wave.t += dt;
    while (waves.length && waves[0].t > 3) waves.shift();

    // Ground plate.
    poly(
      [P(-0.3, -0.3, 0), P(N + 0.3, -0.3, 0), P(N + 0.3, N + 0.3, 0), P(-0.3, N + 0.3, 0)],
      mix(colors["twin-ground"], colors["twin-ground"], 0),
    );
    poly(
      [P(N + 0.3, -0.3, 0), P(N + 0.3, N + 0.3, 0), P(N + 0.3, N + 0.3, -tile * 0.35), P(N + 0.3, -0.3, -tile * 0.35)],
      mix(colors["twin-right"], colors["twin-ground"], 0.3),
    );
    poly(
      [P(-0.3, N + 0.3, 0), P(N + 0.3, N + 0.3, 0), P(N + 0.3, N + 0.3, -tile * 0.35), P(-0.3, N + 0.3, -tile * 0.35)],
      mix(colors["twin-left"], colors["twin-ground"], 0.3),
    );

    const order = [...cells].sort((a, b) => a.i + a.j - (b.i + b.j));
    for (const c of order) {
      const cx = c.i + 0.5,
        cy = c.j + 0.5;
      const d2 = pointer.active
        ? (cx - pointer.x) ** 2 + (cy - pointer.y) ** 2
        : 99;
      const near = Math.exp(-d2 / 2.2);
      c.lift += ((pointer.active ? near : 0) - c.lift) * Math.min(1, dt * 7);
      let waveHit = 0;
      for (const wave of waves) {
        const dist = Math.hypot(cx - wave.x, cy - wave.y);
        const front = wave.t * 4.2;
        waveHit = Math.max(
          waveHit,
          Math.exp(-((dist - front) ** 2) / 0.6) * Math.max(0, 1 - wave.t / 3),
        );
      }
      c.wave += (waveHit - c.wave) * Math.min(1, dt * 10);

      const grow = Math.min(1, Math.max(0, (clock - c.delay) / 1.1));
      const eased = 1 - (1 - grow) ** 3;
      const g = 0.14;
      const x0 = c.i + g,
        x1 = c.i + 1 - g,
        y0 = c.j + g,
        y1 = c.j + 1 - g;

      if (c.kind !== "building") {
        const fill =
          c.kind === "park"
            ? colors["twin-park"]
            : blend(colors["twin-ground"], colors["rule"], 0.6);
        poly([P(x0, y0, 1), P(x1, y0, 1), P(x1, y1, 1), P(x0, y1, 1)], mix(fill, colors["tone-2"], c.wave * 0.6));
        if (c.kind === "park") {
          // a couple of round trees
          for (const [tx, ty] of [[0.35, 0.4], [0.65, 0.62]]) {
            const [px, py] = P(c.i + tx, c.j + ty, tile * 0.18 * eased);
            ctx.beginPath();
            ctx.arc(px, py, tile * 0.13 * eased, 0, Math.PI * 2);
            ctx.fillStyle = mix(colors["tone-2"], colors["twin-park"], 0.35);
            ctx.fill();
          }
        }
        continue;
      }

      const breathe = 1 + 0.035 * Math.sin(clock * 1.3 + c.r * 12);
      const z =
        tile *
        (c.height * eased * breathe + c.lift * 1.3 + c.wave * 0.35);
      const heat = Math.min(1, c.lift * 1.15);
      const hue = c.landmark ? colors["tone-3"] : colors["tone-1"];
      const accent = c.landmark ? 0.55 : 0;
      const top = mix(
        blend(colors["twin-top"], hue, Math.max(accent, heat)),
        colors["tone-2"],
        c.wave * 0.75,
      );
      const left = mix(
        blend(colors["twin-left"], hue, Math.max(accent, heat) * 0.8),
        colors["tone-2"],
        c.wave * 0.5,
      );
      const right = mix(
        blend(colors["twin-right"], hue, Math.max(accent, heat) * 0.7),
        colors["tone-2"],
        c.wave * 0.45,
      );
      poly([P(x0, y1, 0), P(x1, y1, 0), P(x1, y1, z), P(x0, y1, z)], left);
      poly([P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, z), P(x1, y0, z)], right);
      poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], top);

      // floors
      ctx.strokeStyle = mix(colors["twin-right"], colors["twin-left"], 0.2);
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let fz = tile * 0.3; fz < z - tile * 0.12; fz += tile * 0.3) {
        let [a, b] = P(x0, y1, fz);
        ctx.moveTo(a, b);
        [a, b] = P(x1, y1, fz);
        ctx.lineTo(a, b);
        ctx.lineTo(...P(x1, y0, fz));
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // a beacon on landmarks
      if (c.landmark && grow === 1) {
        const [bx, by] = P(c.i + 0.5, c.j + 0.5, z + tile * 0.25);
        ctx.beginPath();
        ctx.arc(bx, by, 2.5 + Math.sin(clock * 3 + c.r * 9) * 1, 0, Math.PI * 2);
        ctx.fillStyle = mix(colors["tone-3"], colors["tone-1"], 0.3);
        ctx.fill();
      }
    }
  }

  readColors();
  resize();
  new ResizeObserver(() => {
    resize();
    if (!running) draw(0);
  }).observe(canvas);
  new MutationObserver(() => {
    readColors();
    if (!running) draw(0);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  if (reduceMotion.matches) {
    clock = 10;
    draw(0);
    return;
  }
  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };
  const stop = () => (running = false);
  new IntersectionObserver(([entry]) =>
    entry.isIntersecting && !document.hidden ? start() : stop(),
  ).observe(canvas);
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );
}
const twinCanvas = document.querySelector(".twin canvas");
if (twinCanvas?.getContext) digitalTwin(twinCanvas);

// src/scripts/chapterBuild.js
// Animación del hero de cada capítulo / grupo de afinidad.
//
// Igual que la torre del inicio: primero se CONSTRUYE algo propio del área
// (una torre de transmisión para PES, una antena para ComSoc, un chip para
// CS, una red neuronal para CIS, órbitas para AESS, una red de personas para
// WIE) y al final esas mismas partículas viajan y forman el logo de Icesi del
// capítulo, que termina nítido.
//
// Motor genérico: cada tema es una lista de trazos (polilíneas). Las
// partículas se reparten a lo largo de los trazos; `key` (0..1) define el
// orden en que aparecen y por dónde pasa el pulso de "energía".

const VW = 560;
const VH = 440;

const T_BUILD = 2.4; // aparecer la forma
const T_HOLD = 1.5; // pulso sobre la forma
const T_MORPH = 1.7; // viajar al logo
const T_SETTLE = 0.7; // aparece el logo nítido
const T_END = T_BUILD + T_HOLD + T_MORPH + T_SETTLE;

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ── utilidades geométricas ──
const circle = (cx, cy, r, n = 28, a0 = 0, a1 = Math.PI * 2) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
const ellipse = (cx, cy, rx, ry, rot, n = 60) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = (Math.PI * 2 * i) / n;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
  });
const seg = (x1, y1, x2, y2) => [
  [x1, y1],
  [x2, y2],
];

// ── temas ──
// Cada uno devuelve { paths, key(x, y, pathIndex, tAlongPath), enter, square? }
const THEMES = {
  // PES · torre de transmisión que se levanta de abajo hacia arriba
  tower() {
    const cx = VW / 2;
    const top = 40;
    const base = 420;
    const P = [];
    const lw = (y) => 18 + ((y - top) / (base - top)) * 92; // media anchura
    // patas
    P.push(seg(cx - lw(base), base, cx - lw(top), top), seg(cx + lw(base), base, cx + lw(top), top));
    // travesaños + diagonales
    const levels = [420, 350, 290, 240, 195, 155, 120, 90, 60, 40];
    for (let i = 0; i < levels.length; i++) {
      const y = levels[i];
      P.push(seg(cx - lw(y), y, cx + lw(y), y));
      if (i < levels.length - 1) {
        const y2 = levels[i + 1];
        P.push(seg(cx - lw(y), y, cx + lw(y2), y2), seg(cx + lw(y), y, cx - lw(y2), y2));
      }
    }
    // crucetas y cables
    for (const [y, w] of [
      [120, 150],
      [195, 175],
    ]) {
      P.push(seg(cx - w, y, cx + w, y), seg(cx - w, y, cx - lw(y + 30), y + 30), seg(cx + w, y, cx + lw(y + 30), y + 30));
      P.push(seg(cx - w, y + 4, cx - w, y + 22), seg(cx + w, y + 4, cx + w, y + 22));
    }
    P.push(seg(cx - lw(40), 40, cx, 14), seg(cx + lw(40), 40, cx, 14));
    return { paths: P, key: (x, y) => 1 - (y - 10) / (base - 10), enter: "grow" };
  },

  // ComSoc · antena que emite ondas
  signal() {
    const ax = VW / 2;
    const ay = 250;
    const P = [seg(ax, 420, ax, ay), seg(ax - 60, 420, ax, ay + 40), seg(ax + 60, 420, ax, ay + 40), circle(ax, ay - 8, 9, 14)];
    const rings = [40, 80, 125, 175, 225];
    for (const r of rings) {
      P.push(circle(ax, ay - 8, r, 30, -Math.PI * 0.82, -Math.PI * 0.18));
    }
    return {
      paths: P,
      key: (x, y) => {
        if (y > ay + 2) return (420 - y) / (420 - ay) * 0.25;
        return 0.25 + 0.75 * clamp(Math.hypot(x - ax, y - ay + 8) / 230);
      },
      enter: "grow",
    };
  },

  // CS · un chip armado con bits que caen
  code() {
    const cx = VW / 2;
    const cy = 225;
    const s = 150;
    const P = [];
    // cuerpo del chip (rejilla)
    for (let i = 0; i <= 6; i++) {
      const t = -s + (2 * s * i) / 6;
      P.push(seg(cx - s, cy + t, cx + s, cy + t));
    }
    P.push(seg(cx - s, cy - s, cx - s, cy + s), seg(cx + s, cy - s, cx + s, cy + s));
    // pines
    for (let i = 0; i < 7; i++) {
      const t = -s + 22 + ((2 * s - 44) * i) / 6;
      P.push(seg(cx + t, cy - s, cx + t, cy - s - 30), seg(cx + t, cy + s, cx + t, cy + s + 30));
      P.push(seg(cx - s, cy + t, cx - s - 30, cy + t), seg(cx + s, cy + t, cx + s + 30, cy + t));
    }
    // </> en el centro
    P.push([
      [cx - 40, cy - 34],
      [cx - 78, cy],
      [cx - 40, cy + 34],
    ]);
    P.push([
      [cx + 40, cy - 34],
      [cx + 78, cy],
      [cx + 40, cy + 34],
    ]);
    P.push(seg(cx + 16, cy - 46, cx - 16, cy + 46));
    return { paths: P, key: (x, y) => 1 - (y - (cy - s - 30)) / (2 * s + 60), enter: "fall", square: true };
  },

  // CIS · red neuronal que se conecta capa por capa
  neural() {
    const layers = [3, 5, 5, 2];
    const xs = [90, 220, 340, 470];
    const nodes = layers.map((n, li) =>
      Array.from({ length: n }, (_, i) => [xs[li], VH / 2 + (i - (n - 1) / 2) * 72]),
    );
    const P = [];
    for (let li = 0; li < nodes.length - 1; li++)
      for (const a of nodes[li]) for (const b of nodes[li + 1]) P.push(seg(a[0] + 16, a[1], b[0] - 16, b[1]));
    for (const layer of nodes) for (const [x, y] of layer) P.push(circle(x, y, 16, 18));
    return { paths: P, key: (x) => (x - 70) / 420, enter: "grow", lineAlpha: 0.22 };
  },

  // AESS · planeta con órbitas y satélites
  orbit() {
    const cx = VW / 2;
    const cy = VH / 2;
    const P = [circle(cx, cy, 46, 36)];
    P.push(ellipse(cx, cy, 120, 46, -0.35), ellipse(cx, cy, 185, 70, 0.28), ellipse(cx, cy, 240, 96, -0.12));
    P.push(circle(cx + 120 * Math.cos(-0.35) , cy + 120 * Math.sin(-0.35), 7, 10));
    P.push(circle(cx - 185 * Math.cos(0.28), cy - 185 * Math.sin(0.28), 7, 10));
    return {
      paths: P,
      key: (x, y) => {
        const a = Math.atan2(y - cy, x - cx);
        const r = Math.hypot(x - cx, y - cy);
        return clamp(r / 250) * 0.55 + ((a + Math.PI) / (Math.PI * 2)) * 0.45;
      },
      enter: "draw",
    };
  },

  // Grupo General · la puerta de entrada: voluntarios que cruzan un portal
  // y llegan a los tres comités
  gateway() {
    const P = [];
    const g = 400; // suelo
    P.push(seg(40, g, 520, g));
    // portal con arco
    P.push(seg(222, g, 222, 178), seg(338, g, 338, 178));
    P.push(circle(280, 178, 58, 30, Math.PI, Math.PI * 2));
    P.push(seg(206, g, 206, 170), seg(354, g, 354, 170));
    P.push(circle(280, 170, 74, 34, Math.PI, Math.PI * 2));
    // voluntarios que llegan
    for (const [x, k] of [
      [64, 1],
      [118, 0.92],
      [168, 0.84],
    ]) {
      const y = g - 4;
      P.push(circle(x, y - 62 * k, 11 * k, 16)); // cabeza
      P.push(circle(x, y - 22 * k, 24 * k, 18, Math.PI * 1.1, Math.PI * 1.9)); // hombros
      P.push(seg(x - 14 * k, y - 26 * k, x - 12 * k, y), seg(x + 14 * k, y - 26 * k, x + 12 * k, y)); // cuerpo
    }
    // comités al otro lado
    const nodes = [
      [452, 196],
      [494, 286],
      [446, 360],
    ];
    for (const [x, y] of nodes) {
      const d = Math.hypot(x - 338, y - 286);
      P.push(seg(340, 286, x - ((x - 338) / d) * 22, y - ((y - 286) / d) * 22));
      P.push(circle(x, y, 22, 24));
      P.push(circle(x, y, 8, 12));
    }
    return { paths: P, key: (x) => (x - 40) / 480, enter: "grow", lineAlpha: 0.22 };
  },

  // WIE · una red de mujeres que se conectan alrededor del símbolo ♀
  network() {
    const V = [VW / 2, 205]; // centro del símbolo de Venus
    const people = [
      [92, 125],
      [280, 70],
      [468, 130],
      [486, 320],
      [380, 375],
      [118, 340],
    ];
    const P = [];
    // símbolo ♀ al centro
    P.push(circle(V[0], V[1], 50, 44));
    P.push(seg(V[0], V[1] + 50, V[0], V[1] + 128), seg(V[0] - 32, V[1] + 92, V[0] + 32, V[1] + 92));
    const link = (x1, y1, r1, x2, y2, r2) => {
      const d = Math.hypot(x2 - x1, y2 - y1);
      const ux = (x2 - x1) / d;
      const uy = (y2 - y1) / d;
      P.push(seg(x1 + ux * r1, y1 + uy * r1, x2 - ux * r2, y2 - uy * r2));
    };
    // cada mujer se conecta al símbolo y a su vecina
    people.forEach(([x, y], i) => {
      link(V[0], V[1], 56, x, y, 42);
      const [nx, ny] = people[(i + 1) % people.length];
      if (i < people.length - 1) link(x, y, 42, nx, ny, 42);
    });
    people.forEach(([x, y], i) => {
      // figura de mujer: cabeza, melena que cae a los lados, moño y vestido
      P.push(circle(x, y - 22, 11, 20)); // cabeza
      P.push([
        [x - 15, y - 4],
        [x - 18, y - 20],
        ...circle(x, y - 22, 18, 20, Math.PI * 1.06, Math.PI * 1.94),
        [x + 18, y - 20],
        [x + 15, y - 4],
      ]); // melena
      if (i % 2 === 0) P.push(circle(x + 13, y - 41, 6, 12)); // moño
      P.push([
        [x - 7, y - 4],
        [x + 7, y - 4],
        [x + 26, y + 40],
        [x - 26, y + 40],
        [x - 7, y - 4],
      ]); // vestido
    });
    return {
      paths: P,
      key: (x, y) => {
        const dv = Math.hypot(x - V[0], y - V[1] - 30);
        if (dv < 80) return 0.05 + (dv / 80) * 0.15; // primero el ♀
        const i = people.reduce(
          (best, p, k) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(people[best][0] - x, people[best][1] - y) ? k : best),
          0,
        );
        return 0.25 + ((i + 0.5) / people.length) * 0.75;
      },
      enter: "grow",
      lineAlpha: 0.35,
    };
  },
};

// Reparte N puntos a lo largo de todas las polilíneas, proporcional a su largo.
function sampleAlong(paths, N) {
  const segs = [];
  let total = 0;
  paths.forEach((pl, pi) => {
    for (let i = 0; i < pl.length - 1; i++) {
      const [x1, y1] = pl[i];
      const [x2, y2] = pl[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len > 0) {
        segs.push({ x1, y1, x2, y2, len, at: total, pi });
        total += len;
      }
    }
  });
  const pts = [];
  for (let i = 0; i < N; i++) {
    const d = ((i + 0.5) / N) * total;
    let lo = 0;
    let hi = segs.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (segs[mid].at <= d) lo = mid;
      else hi = mid - 1;
    }
    const s = segs[lo];
    const t = (d - s.at) / s.len;
    pts.push({ x: s.x1 + (s.x2 - s.x1) * t, y: s.y1 + (s.y2 - s.y1) * t, pi: s.pi });
  }
  return pts;
}

// Puntos (con color) del logo, a partir de sus píxeles opacos.
function sampleLogo(img, rect, target = 950) {
  const c = document.createElement("canvas");
  c.width = Math.round(rect.w);
  c.height = Math.round(rect.h);
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, c.width, c.height);
  const { data } = g.getImageData(0, 0, c.width, c.height);
  let count = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 110) count++;
  const step = Math.max(1, Math.sqrt(count / target));
  const pts = [];
  for (let y = step / 2; y < c.height; y += step)
    for (let x = step / 2; x < c.width; x += step) {
      const k = (Math.floor(y) * c.width + Math.floor(x)) * 4;
      if (data[k + 3] > 110) pts.push({ x: rect.x + x, y: rect.y + y, c: [data[k], data[k + 1], data[k + 2]] });
    }
  return pts;
}

const hex = (h) => {
  const v = parseInt(h.replace("#", ""), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};

function loadImg(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

export function initChapterBuild(canvas) {
  const theme = THEMES[canvas.dataset.art] || THEMES.network;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let runId = 0;

  const isDark = () => document.documentElement.dataset.theme === "dark";

  function fit() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(((w * VH) / VW) * dpr);
    const s = canvas.width / VW;
    ctx.setTransform(s, 0, 0, s, 0, 0);
  }

  async function run(skipToEnd = false) {
    const id = ++runId;
    cancelAnimationFrame(raf);
    const dark = isDark();
    const img = await loadImg(dark ? canvas.dataset.logoDark : canvas.dataset.logo).catch(() => null);
    if (!img || id !== runId) return;
    fit();

    const lw = VW - 40;
    const lh = (lw * img.height) / img.width;
    const h = Math.min(lh, VH - 60);
    const w = (h * img.width) / img.height;
    const rect = { x: (VW - w) / 2, y: (VH - h) / 2, w, h };

    const accent = hex(dark ? canvas.dataset.accentDark : canvas.dataset.accent);
    const accent2 = hex(canvas.dataset.accent2);
    const drawLogo = (a) => {
      ctx.globalAlpha = a;
      ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
      ctx.globalAlpha = 1;
    };

    if (reduce || skipToEnd) {
      ctx.clearRect(0, 0, VW, VH);
      drawLogo(1);
      return;
    }

    const logoPts = sampleLogo(img, rect);
    const N = logoPts.length;
    const { paths, key, enter, square, lineAlpha = 0.16 } = theme();
    const form = sampleAlong(paths, N).map((p) => ({ ...p, k: clamp(key(p.x, p.y, p.pi)) }));
    // Emparejar por x: el viaje al logo se lee como un barrido ordenado.
    form.sort((a, b) => a.x - b.x);
    logoPts.sort((a, b) => a.x - b.x);
    // Rango de key por trazo, para dibujar las líneas a medida que se construyen.
    const pathK = paths.map(() => [1, 0]);
    for (const p of form) {
      const r = pathK[p.pi];
      r[0] = Math.min(r[0], p.k);
      r[1] = Math.max(r[1], p.k);
    }
    const parts = form.map((f, i) => {
      const L = logoPts[i];
      const sx = enter === "fall" ? f.x + (Math.random() - 0.5) * 30 : VW / 2 + (f.x - VW / 2) * 0.6;
      const sy = enter === "fall" ? f.y - 260 - Math.random() * 120 : VH / 2 + (f.y - VH / 2) * 0.6;
      // punto de control de la curva hacia el logo
      const mx = (f.x + L.x) / 2 + (Math.random() - 0.5) * 120;
      const my = (f.y + L.y) / 2 + (Math.random() - 0.5) * 120;
      return { f, L, sx, sy, mx, my, j: Math.random() };
    });

    const t0 = performance.now();
    const frame = (now) => {
      if (id !== runId) return;
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, VW, VH);

      const build = clamp(t / T_BUILD);
      const holdT = clamp((t - T_BUILD) / T_HOLD);
      const morphT = clamp((t - T_BUILD - T_HOLD) / T_MORPH);
      const settle = clamp((t - T_BUILD - T_HOLD - T_MORPH) / T_SETTLE);
      const wave = t < T_BUILD ? build * 1.1 : holdT * 1.3 - 0.15;

      // estructura (líneas tenues) mientras se construye; se desvanece al viajar
      const linesA = lineAlpha * (1 - ease(clamp(morphT * 1.6)));
      if (linesA > 0.002) {
        ctx.lineWidth = 1;
        paths.forEach((pl, pi) => {
          const [k0, k1] = pathK[pi];
          const a = clamp((build * 1.15 - k0) / Math.max(0.05, k1 - k0 + 0.05));
          if (a <= 0) return;
          ctx.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${linesA * a})`;
          ctx.beginPath();
          pl.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.stroke();
        });
      }

      // partículas
      const pAlpha = 1 - ease(settle);
      if (pAlpha > 0.002) {
        for (const p of parts) {
          const appear = clamp((build * 1.15 - p.f.k) / 0.15);
          if (appear <= 0) continue;
          let x, y;
          let col = accent;
          const m = ease(clamp((morphT - p.j * 0.25) / 0.75));
          if (morphT <= 0) {
            const e = ease(appear);
            x = p.sx + (p.f.x - p.sx) * e;
            y = p.sy + (p.f.y - p.sy) * e;
            // pulso de energía que recorre la forma según `key`
            const glow = Math.exp(-Math.pow((p.f.k - wave) / 0.07, 2));
            col = accent.map((v, i) => Math.round(v + (accent2[i] - v) * glow));
          } else {
            const u = 1 - m;
            x = u * u * p.f.x + 2 * u * m * p.mx + m * m * p.L.x;
            y = u * u * p.f.y + 2 * u * m * p.my + m * m * p.L.y;
            col = accent.map((v, i) => Math.round(v + (p.L.c[i] - v) * m));
          }
          ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${appear * pAlpha})`;
          const r = morphT > 0 ? 1.7 - 0.5 * m : 1.9;
          if (square) ctx.fillRect(x - r, y - r, r * 2, r * 2);
          else {
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (settle > 0) drawLogo(ease(settle));
      if (t < T_END) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }

  // Arranca cuando el canvas entra en pantalla.
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        io.disconnect();
        run();
      }
    },
    { threshold: 0.25 },
  );
  io.observe(canvas);

  // Cambio de tema o de tamaño: deja el logo final con la versión correcta.
  new MutationObserver(() => run(true)).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => run(true), 200);
  });

  // Tocar el canvas repite la construcción.
  canvas.addEventListener("click", () => run());
}

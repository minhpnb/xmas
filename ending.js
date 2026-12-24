const ENDING = ["Cảm ơn cậu nhèo."];
async function playEnding() {
  const box = $("words");
  const lines = ENDING.map((line) => {
    const p = document.createElement("p");
    line
      .normalize("NFC")
      .split(/(\s+)/)
      .forEach((word) => {
        if (/^\s+$/.test(word)) return p.append(" ");
        const w = document.createElement("span");
        w.className = "w";
        Array.from(word).forEach((ch) => {
          const c = document.createElement("span");
          c.className = "c";
          c.textContent = ch;
          w.append(c);
        });
        p.append(w);
      });
    box.append(p);
    return p;
  });
  await document.fonts.ready;
  await wait(600);
  for (const p of lines) {
    for (const c of p.querySelectorAll(".c")) {
      c.classList.add("on");
      if (!calm) await wait(75);
    }
    await wait(calm ? 0 : 420);
  }
  await wait(calm ? 5000 : 500);
  if (!calm) await toDust(box);
  box.hidden = true;
  await merry();
  $("again").hidden = false;
}

async function toDust(box) {
  const W = innerWidth,
    H = innerHeight,
    d = Math.min(devicePixelRatio || 1, 2);
  box.classList.add("shake");
  await wait(300);
  const cv = $("dust"),
    g = cv.getContext("2d", { willReadFrequently: true });
  cv.width = W * d;
  cv.height = H * d;
  g.scale(d, d);
  const style = getComputedStyle(box);
  g.font = `${style.fontSize} ${style.fontFamily}`;
  g.textBaseline = "middle";
  g.fillStyle = "#fff";
  box.querySelectorAll(".w").forEach((w) => {
    const r = w.getBoundingClientRect();
    g.fillText(w.textContent, r.left, r.top + r.height / 2);
  });
  const data = g.getImageData(0, 0, cv.width, cv.height).data;
  const step = Math.max(2, Math.round(2.3 * d)),
    bits = [];
  const area = box.getBoundingClientRect(),
    cx = area.left + area.width / 2,
    cy = area.top + area.height / 2;
  for (let y = 0; y < cv.height; y += step)
    for (let x = 0; x < cv.width; x += step)
      if (data[(y * cv.width + x) * 4 + 3] > 120) {
        const px = x / d,
          py = y / d,
          a = Math.atan2(py - cy, px - cx) + rand(-0.5, 0.5),
          v = rand(60, Math.max(W, H) * 0.9);
        bits.push({
          x: px,
          y: py,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          size: rand(1.2, 3),
          life: rand(1.4, 2.6),
          color: pick(["#fff", "#ff9ebb", "#ffd66b", "#9fe8ff"]),
        });
      }
  box.style.visibility = "hidden";
  return new Promise((done) => {
    setTimeout(done, 900);
    const start = performance.now();
    const draw = (now) => {
      const t = (now - start) / 1000;
      g.clearRect(0, 0, W, H);
      if (t < 0.4) {
        const flash = g.createRadialGradient(cx, cy, 0, cx, cy, 80 + t * 600);
        flash.addColorStop(0, `rgba(255,240,210,${0.8 - t * 2})`);
        flash.addColorStop(1, "rgba(255,240,210,0)");
        g.globalAlpha = 1;
        g.fillStyle = flash;
        g.fillRect(0, 0, W, H);
      }
      const spread = (1 - Math.exp(-2.2 * t)) / 2.2;
      for (const b of bits) {
        if (t > b.life) continue;
        g.globalAlpha = 1 - t / b.life;
        g.fillStyle = b.color;
        g.fillRect(
          b.x + b.vx * spread,
          b.y + b.vy * spread + 70 * t * t,
          b.size,
          b.size,
        );
      }
      if (t < 2.6) requestAnimationFrame(draw);
      else {
        g.clearRect(0, 0, W, H);
      }
    };
    requestAnimationFrame(draw);
  });
}

async function merry() {
  const box = $("merry");
  let n = 0;
  const word = (w) =>
    `<span aria-hidden="true">${[...w].map((c) => `<b style="--d:${(n++ * 0.09).toFixed(2)}s">${c}</b>`).join("")}</span>`;
  const balls = [
    ["#ff5d7a", 8, 70],
    ["#ffd45c", 22, 34],
    ["#6cc6ff", 78, 44],
    ["#6ee7a8", 92, 80],
  ]
    .map(
      ([c, x, len], i) =>
        `<i style="--c:${c};left:${x}%;--len:${len}px;animation-delay:-${i * 0.8}s"></i>`,
    )
    .join("");
  const twinkles = Array.from(
    { length: 16 },
    () =>
      `<i style="left:${rand(4, 94)}%;top:${rand(14, 80)}%;font-size:${rand(10, 22)}px;animation-delay:-${rand(0, 2)}s">✦</i>`,
  ).join("");
  box.innerHTML = `<div class="balls" aria-hidden="true">${balls}</div><div class="twinkles" aria-hidden="true">${twinkles}</div>
    <div class="star">⭐</div>
    <h1 aria-label="Merry Christmas">${word("Merry")}${word("Christmas")}</h1>
    <div class="rule" aria-hidden="true">❄</div>
    <p class="wish">Wishing you a Christmas filled with love and joy ♡</p>
    <div class="gifts" aria-hidden="true">${["🎁", "🦌", "🎅", "⛄", "🔔"].map((e, i) => `<i style="--d:${(1.5 + i * 0.12).toFixed(2)}s">${e}</i>`).join("")}</div>`;
  box.hidden = false;
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="sleigh" aria-hidden="true">
      <span class="sleigh-scene"><span class="sleigh-sprite"></span></span>
    </div>`,
  );
  if (!calm) {
    for (let i = 0; i < 9; i++) setTimeout(() => firework(box), 1200 + i * 650);
  }
  await wait(calm ? 0 : 2600);
}

function firework(box) {
  const x = rand(0.12, 0.88) * innerWidth,
    y = rand(0.12, 0.34) * innerHeight;
  const color = pick(["#ffd66b", "#ff9ebb", "#9fe8ff", "#a8f0c0"]);
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("s"),
      a = (i / 24) * 6.283,
      r = rand(35, 75);
    s.style.cssText = `left:${x}px;top:${y}px;background:${color};box-shadow:0 0 8px ${color}`;
    document.body.append(s);
    s.animate(
      [
        { transform: "none", opacity: 1 },
        {
          transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 24}px) scale(.2)`,
          opacity: 0,
        },
      ],
      { duration: rand(900, 1300), easing: "cubic-bezier(.1,.7,.4,1)" },
    ).onfinish = () => s.remove();
  }
}
document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="lights" aria-hidden="true">${Array.from(
    { length: Math.ceil(innerWidth / 34) },
    (_, i) =>
      `<i style="--c:${["#ff5d7a", "#ffd45c", "#6ee7a8", "#6cc6ff"][i % 4]};animation-delay:-${(i % 3) * 0.5}s;margin-top:${[2, 10, 14, 10][i % 4]}px"></i>`,
  ).join("")}</div>`,
);

(function snow() {
  const cv = $("snow"),
    g = cv.getContext("2d");
  const flake = document.createElement("canvas");
  flake.width = flake.height = 32;
  const f = flake.getContext("2d"),
    glow = f.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fff");
  glow.addColorStop(0.4, "#ffffffcc");
  glow.addColorStop(1, "#fff0");
  f.fillStyle = glow;
  f.fillRect(0, 0, 32, 32);
  let W,
    H,
    last = 0;
  const resize = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
  };
  resize();
  addEventListener("resize", () => {
    resize();
    if (calm) draw(0);
  });
  const flakes = Array.from({ length: innerWidth < 900 ? 90 : 180 }, (_, i) => {
    const z = i % 12 === 0 ? 3 : i % 3 === 0 ? 2 : 1;
    return {
      x: Math.random(),
      y: Math.random(),
      r: rand(2, 4) * z,
      v: rand(14, 24) * z,
      p: rand(0, 6.3),
      a: z === 3 ? 0.45 : 0.35 + z * 0.25,
    };
  });
  function draw(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    g.clearRect(0, 0, W, H);
    for (const s of flakes) {
      s.y = (s.y + (calm ? 0 : (s.v * dt) / H)) % 1;
      g.globalAlpha = s.a;
      g.drawImage(
        flake,
        s.x * W + Math.sin(now / 1400 + s.p) * s.r * 4,
        s.y * (H + 30) - 15,
        s.r * 2,
        s.r * 2,
      );
    }
    if (!calm) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

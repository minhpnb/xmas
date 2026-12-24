// SỬA NỘI DUNG THƯ Ở ĐÂY (dòng đầu là lời chào)
const LETTER = `

Chúc cậu một giáng sinh an lành và ấm áp nhé 🎅🏻❄️

From ♡`;

const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const phoneLayout = matchMedia("(max-width: 699px)");
const font = document.createElement("link");
font.rel = "stylesheet";
font.href =
  "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";
document.head.append(font);

const look = document.createElement("style");
look.textContent = `
#text{font-family:"Patrick Hand","Segoe UI",sans-serif!important;font-size:20px!important;line-height:1.65!important;letter-spacing:.2px;color:#4a2c35!important;text-align:left!important;white-space:pre-wrap}
@media ${phoneLayout.media}{#text{font-size:clamp(17px,4.8vw,20px)!important}}
`;
document.head.append(look);

const toURL = (body) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-54 -54 108 108">${body}</svg>`,
  );
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

const PETAL = {
  round:
    "M0 0C-13-5-32-24-27-39C-23-49-10-50-3-47Q0-45 3-47C12-51 25-47 28-37C32-22 13-5 0 0Z",
  point: "M0 0C-12-9-19-24-10-37Q-4-44 0-51Q4-44 10-37C19-24 12-9 0 0Z",
  notch:
    "M0 0C-14-6-33-25-27-40Q-23-50-13-47Q-7-52 0-41Q7-52 13-47Q23-50 27-40C33-25 14-6 0 0Z",
  thin: "M0 0C-5-8-9-30-6-44Q-4-51 0-48Q4-51 6-44C9-30 5-8 0 0Z",
};

const petal = (shape, fill, edge) =>
  `<path d="${PETAL[shape]}" transform="translate(0 -1) scale(1.03)" fill="#4a1030" opacity=".1"/>` +
  `<path d="${PETAL[shape]}" fill="url(#${fill})" stroke="${edge}" stroke-opacity=".45" stroke-width=".7"/>` +
  `<path d="M0-6Q-1-24 0-39M-1-9Q-7-22-10-35M1-9Q7-22 10-35" fill="none" stroke="${edge}" stroke-opacity=".28" stroke-width=".7" stroke-linecap="round"${shape === "thin" ? ' transform="scale(.45 1)"' : ""}/>` +
  `<path d="${PETAL[shape]}" transform="translate(0 -3) scale(.9)" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width=".9"/>`;
const ring = (shape, n, scale, fill, edge, turn = 0) =>
  many(
    n,
    (i) =>
      `<g transform="rotate(${(i * 360) / n + turn}) scale(${scale})">${petal(shape, fill, edge)}</g>`,
  );

const dots = (n, r, size, color, turn = 0) =>
  many(
    n,
    (i) =>
      `<circle cx="${Math.cos((i * 6.283) / n + turn) * r}" cy="${Math.sin((i * 6.283) / n + turn) * r}" r="${size}" fill="${color}"/>`,
  );

const stamens = (n, r, line, tip) =>
  many(n, (i) => {
    const a = (i * 6.283) / n + 0.3,
      k = r * (i % 2 ? 1 : 0.7),
      x = Math.cos(a) * k,
      y = Math.sin(a) * k;
    return `<path d="M0 0Q${x * 0.3 - y * 0.2} ${y * 0.3 + x * 0.2} ${x} ${y}" fill="none" stroke="${line}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="1.7" fill="${tip}"/>`;
  });

const seeds = (n, r, colors, size) =>
  many(n, (i) => {
    const d = r * Math.sqrt((i + 0.5) / n),
      a = i * 2.39996;
    return `<circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="${size}" fill="${colors[i % colors.length]}"/>`;
  });

const grad = (id, inner, outer) =>
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" r="50"><stop offset=".08" stop-color="${inner}"/><stop offset=".55" stop-color="${outer}" stop-opacity="1"/><stop offset="1" stop-color="${outer}"/></radialGradient>`;

const flower = ([deep, light], body) =>
  toURL(
    `<defs>${grad("a", deep, light)}${grad("b", light, deep)}${grad("c", deep, "#fff4f6")}</defs>${body}`,
  );

const colors = [
  ["#d6175a", "#ff8fb1"],
  ["#f2477c", "#ffd3e0"],
  ["#7446d6", "#d3bdff"],
  ["#2a6fd1", "#b4d9ff"],
  ["#ea4f14", "#ffc988"],
  ["#a80f3f", "#f36c90"],
  ["#e47d05", "#ffe278"],
];

const rose = (c) =>
  flower(
    c,
    ring("round", 5, 1.04, "a", c[0]) +
      ring("round", 5, 0.86, "b", c[0], 36) +
      ring("round", 5, 0.68, "a", c[0], 8) +
      `<circle r="22" fill="${c[0]}"/>` +
      many(11, (i) => {
        const r = 21.5 - i * 1.7;
        return `<g transform="rotate(${i * 137.5}) translate(0 ${-i * 0.15})"><path d="M${-r} 0C${-r} ${-r * 1.35} ${r} ${-r * 1.35} ${r} 0C${r * 0.55} ${-r * 0.72} ${-r * 0.55} ${-r * 0.72} ${-r} 0Z" fill="${c[1]}" stroke="#fff" stroke-opacity=".65" stroke-width=".7"/></g>`;
      }) +
      `<path d="M-3 1C-4-4 4-5 3 0S-1 3-1 0" fill="none" stroke="${c[1]}" stroke-width="1.4" stroke-linecap="round"/>`,
  );

const peony = (c) =>
  flower(
    c,
    ring("notch", 8, 1.03, "a", c[0]) +
      ring("notch", 8, 0.86, "b", c[0], 22) +
      ring("round", 7, 0.7, "a", c[0], 5) +
      ring("notch", 7, 0.54, "c", c[0], 31) +
      ring("round", 5, 0.37, "b", c[0], 12) +
      stamens(14, 14, "#f2a81d", "#ffd84d") +
      seeds(18, 6, ["#ffd84d", "#f2a81d"], 1.4),
  );

const sakura = (c) =>
  flower(
    c,
    ring("notch", 5, 1.05, "c", c[0]) +
      ring("thin", 5, 0.5, "a", c[0], 36) +
      stamens(15, 21, c[0], "#ffc933") +
      `<circle r="5" fill="#fff3a8" stroke="#e8a22a" stroke-width=".8"/>` +
      dots(5, 2.3, 1, "#c9781a"),
  );

const lily = (c) =>
  flower(
    c,
    ring("point", 3, 1.05, "c", c[0]) +
      ring("point", 3, 1, "a", c[0], 60) +
      many(
        6,
        (i) =>
          `<g transform="rotate(${i * 60})"><path d="M0-6Q1.5-24 0-40" fill="none" stroke="#fff" stroke-width="1.6" opacity=".75"/>` +
          [
            [-3, -15],
            [3, -18],
            [-2, -23],
            [2.5, -12],
            [0, -27],
          ]
            .map(
              ([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="${c[0]}"/>`,
            )
            .join("") +
          "</g>",
      ) +
      stamens(6, 27, "#cfe58a", "#a8480f") +
      `<circle r="4" fill="#d9ec9a"/>`,
  );

const daisy = (c) =>
  flower(
    c,
    ring("thin", 18, 1.05, "c", c[0]) +
      ring("thin", 16, 0.82, "a", c[0], 10) +
      `<circle r="14" fill="#e89a10"/><circle r="12" fill="#ffc21f"/>` +
      seeds(60, 12, ["#ffe066", "#e8930c", "#b86b00"], 1.15) +
      `<circle cx="-3" cy="-4" r="4" fill="#fff" opacity=".25"/>`,
  );
const sunflower = flower(
  ["#f28500", "#ffe552"],
  ring("point", 18, 1.04, "b", "#c46a00") +
    ring("point", 16, 0.86, "a", "#c46a00", 11) +
    `<circle r="21" fill="#8a4a1d"/><circle r="18" fill="#4a2210"/>` +
    seeds(110, 19, ["#c9782f", "#6a321b", "#9a551f"], 1.45) +
    dots(26, 20, 1.2, "#ffb52e") +
    `<circle r="6" fill="#2e1509" opacity=".7"/>`,
);

const FLOWERS = colors
  .flatMap((c) => [rose(c), peony(c), sakura(c), lily(c), daisy(c)])
  .concat(sunflower, sunflower, sunflower);

const leafShape = (fill) =>
  `<path d="M0 46C-20 34-34 6-22-18Q-12-34 0-46Q12-34 22-18C34 6 20 34 0 46Z" fill="${fill}" stroke="#3f7d4a" stroke-width="1"/>` +
  `<path d="M0 46C20 34 34 6 22-18Q12-34 0-46Z" fill="#245c34" opacity=".18"/>` +
  `<path d="M0 46Q-2 0 0-40" fill="none" stroke="#cfe8c4" stroke-width="1.6"/>` +
  many(
    5,
    (i) =>
      `<path d="M0 ${30 - i * 14}q-7-3-${18 - i * 2}-12M0 ${30 - i * 14}q7-3 ${18 - i * 2}-12" fill="none" stroke="#cfe8c4" stroke-width=".9" opacity=".8"/>`,
  );
const LEAF = toURL(leafShape("#74b36f"));

const stem = (d, w = 2) =>
  `<path d="${d}" fill="none" stroke="#5f9060" stroke-width="${w}" stroke-linecap="round"/>`;
const leafAt = (x, y, r, k = 1, fill = "#86b67e") =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M0 0C-9-6-9-19 0-27C9-19 9-6 0 0Z" fill="${fill}" stroke="#557f55" stroke-width=".6"/><path d="M0 0C9-6 9-19 0-27Z" fill="#245c34" opacity=".18"/><path d="M0-1V-23M0-7l-4-5M0-7l4-5M0-13l-4-5M0-13l4-5" fill="none" stroke="#e2f0da" stroke-width=".6"/></g>`;
const tips = [
  [-30, -20],
  [-14, -40],
  [4, -46],
  [22, -34],
  [32, -12],
  [-24, 4],
  [18, -6],
  [-4, -22],
];

const tiny =
  `<circle r="5.2" fill="#e9c9d6" opacity=".55"/>` +
  dots(5, 2.9, 2.5, "#fff") +
  `<circle r="1.7" fill="#f3b93b"/><circle cx="-.4" cy="-.4" r=".7" fill="#fff3a8"/>`;
const baby = toURL(
  stem("M0 52Q-2 20 0 0", 1.8) +
    leafAt(0, 34, -55, 0.8) +
    leafAt(0, 24, 55, 0.8) +
    tips
      .map(
        ([x, y]) =>
          stem(`M0 24Q${x * 0.2} ${y * 0.4 + 8} ${x} ${y}`, 0.9) +
          [
            [0, 0],
            [-7, 5],
            [6, 6],
            [1, -7],
            [8, -2],
          ]
            .map(
              ([a, b]) =>
                `<g transform="translate(${x + a} ${y + b})">${tiny}</g>`,
            )
            .join(""),
      )
      .join(""),
);

const lavender = toURL(
  [-24, 0, 24]
    .map(
      (r) =>
        `<g transform="rotate(${r} 0 52)">${stem("M0 52V-34")}${leafAt(0, 46, -28, 0.8)}` +
        many(15, (i) => {
          const s = i % 2 ? 1 : -1,
            x = s * (i < 3 ? 2 : 4),
            y = -48 + i * 4.1;
          return `<g transform="translate(${x} ${y}) rotate(${s * 32})"><ellipse rx="3.3" ry="5.2" fill="${["#8660c9", "#a886e0", "#c3aaf0"][i % 3]}" stroke="#6a47ad" stroke-width=".5"/><ellipse cx="-.8" cy="-1.6" rx="1" ry="1.8" fill="#eee4ff"/></g>`;
        }) +
        "</g>",
    )
    .join(""),
);

const greenery = toURL(
  stem("M0 52C-14 20 14-10 2-48", 2.4) +
    [36, 20, 4, -12, -28]
      .map(
        (y, i) =>
          leafAt(0, y, -58, 1 - i * 0.08, "#9fc3a4") +
          leafAt(0, y - 7, 58, 1 - i * 0.08, "#7fab84"),
      )
      .join("") +
    leafAt(2, -46, 0, 0.7),
);

const tulip = (fill, edge) =>
  toURL(
    `<defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${fill}"/><stop offset="1" stop-color="${edge}"/></linearGradient></defs>` +
      stem("M0 52Q5 20 0-14", 3.2) +
      leafAt(1, 48, -24, 1.9) +
      leafAt(1, 50, 30, 1.5) +
      `<path d="M0-12C-18-12-22-28-15-46Q-4-40 0-28Q4-40 15-46C22-28 18-12 0-12Z" fill="url(#t)" stroke="${edge}" stroke-width="1"/>` +
      `<path d="M0-12C-14-20-12-38 0-51C12-38 14-20 0-12Z" fill="url(#t)" stroke="${edge}" stroke-width="1"/>` +
      `<path d="M-4-18Q-9-30-2-43M-13-22Q-17-30-14-40" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>`,
  );

const sprigSprites = [
  baby,
  baby,
  baby,
  lavender,
  greenery,
  greenery,
  tulip("#ff6f91", "#d6336c"),
  tulip("#ffb347", "#e8730c"),
].map((url) => {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 320;
  const img = new Image();
  img.onload = () => sprite.getContext("2d").drawImage(img, 0, 0, 320, 320);
  img.src = url;
  return sprite;
});

const flyers = [];
function prepareFlowers() {
  const W = innerWidth,
    H = innerHeight;
  const phone = phoneLayout.matches;
  flyers.length = 0;
  const k = phone
    ? Math.min(W / 420, 1) * 0.7
    : Math.max(0.85, Math.min(1.25, Math.min(W, H) / 640));

  const dens = phone ? 0.48 : Math.max(0.55, Math.min(1, (W + H) / 2300));

  const mx = phone ? 46 : Math.max(46, (W - 500) / 2);
  const my = phone ? 80 : 70;
  const spots = [];

  [
    [0, 0, 170 * k, 135 * k, 90],
    [W, 0, 185 * k, 175 * k, 100],
    [0, H * 0.47, 95 * k, 125 * k, phone ? 40 : 50],
    [W, H * 0.45, 90 * k, 140 * k, phone ? 40 : 50],
    [0, H, 190 * k, 170 * k, 90],
    [W, H, 180 * k, 180 * k, 90],
    [W * 0.5, H, W * 0.3, 75 * k, 45],
    [W * 0.45, 0, W * 0.16, 40 * k, 15],
  ].forEach(([cx, cy, rx, ry, count]) => {
    for (let i = 0; i < count * 0.65 * dens; i++) {
      const r = Math.sqrt(Math.random()),
        angle = rand(0, Math.PI * 2);
      let x = Math.abs(cx + Math.cos(angle) * r * rx);
      let y = Math.abs(cy + Math.sin(angle) * r * ry);
      if (x > W) x = 2 * W - x;
      if (y > H) y = 2 * H - y;
      let size = (50 - r * 22) * k * rand(0.75, 1.25);
      let h = size * 0.48;

      if (
        !phone &&
        x + h > mx &&
        x - h < W - mx &&
        y + h > my &&
        y - h < H - my
      ) {
        const push = [x + h - mx, W - mx - x + h, y + h - my, H - my - y + h];
        const side = push.indexOf(Math.min(...push));
        const move = push[side] + rand(0, 14);
        if (side === 0) x -= move;
        else if (side === 1) x += move;
        else if (side === 2) y -= move;
        else y += move;
      }
      spots.push({ x, y, size });
    }
  });

  if (phone) {
    const { left, right, top, bottom } = document.querySelector(".paper").getBoundingClientRect();
    const addFlower = (x, y, min, max) => {
      spots.push({ x: x + rand(-4, 4), y: y + rand(-4, 4), size: rand(min, max) });
    };

    // Hai hàng so le ở đầu và chân thư để hoa phủ đều các khoảng hở.
    for (let x = 16; x < W; x += 31) {
      addFlower(x, top + 4, 34, 47);
      addFlower(x, bottom - 4, 34, 47);
      addFlower(x - 12, top - 19, 24, 36);
      addFlower(x - 12, bottom + 16, 24, 36);
    }

    for (let y = top + 28; y < bottom - 18; y += 36) {
      addFlower(left + 5, y, 28, 36);
      addFlower(right - 5, y + 12, 28, 36);
      addFlower(left - 11, y + 17, 23, 32);
      addFlower(right + 11, y - 5, 23, 32);
    }
  }

  spots.forEach((spot, i) => {
    const leaf = i % 7 === 0;
    flyers.push({
      x: spot.x / W,
      y: spot.y / H,
      size: spot.size,
      leaf,
      sprite: leaf
        ? sprites[sprites.length - 1]
        : sprites[Math.floor(rand(0, sprites.length - 1))],
      delay: rand(0, 600),
      time: rand(1100, 1700),
      spin: rand(-6, 6),
      phase: rand(0, 6.3),
    });
  });

  const addSprig = (x, y, dir, size) => {
    dir += rand(-0.3, 0.3);
    flyers.push({
      sprig: true,
      leaf: true,
      x: x / W,
      y: y / H,
      size,
      dir,
      sprite: sprigSprites[Math.floor(rand(0, sprigSprites.length))],
      delay: rand(0, 500),
      time: rand(1100, 1700),
      spin: rand(-2, 2),
      phase: rand(0, 6.3),
    });
  };
  const side = phone ? 62 : (130 * k) / 1.25,
    edge = phone ? 72 : (110 * k) / 1.25;
  for (let x = 10; x < W; x += phone ? 50 : 30 / dens) {
    addSprig(x, -6, Math.PI, edge * rand(0.75, 1));
    addSprig(x, H + 6, 0, edge * rand(0.8, 1.15));
  }
  for (let y = 40; y < H - 30; y += phone ? 84 : 38 / dens) {
    addSprig(-6, y, Math.PI / 2, side * rand(0.8, 1));
    addSprig(W + 6, y, -Math.PI / 2, side * rand(0.8, 1));
  }
  [
    [0, 0, 2.36],
    [W, 0, -2.36],
    [0, H, 0.79],
    [W, H, -0.79],
  ].forEach(([x, y, dir]) => {
    for (let i = 0; i < (phone ? 4 : 7); i++)
      addSprig(
        x,
        y,
        dir + rand(-0.3, 0.3),
        (phone ? 120 : 170) * rand(0.8, 1.1),
      );
  });

  flyers.sort((a, b) => b.leaf - a.leaf); // cành lá nằm dưới hoa
}

// Vẽ mỗi loại hoa một lần, sau đó chỉ việc dán lại lên canvas
const sprites = [...FLOWERS, LEAF].map((url) => {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 256;
  const img = new Image();
  img.onload = () => sprite.getContext("2d").drawImage(img, 0, 0, 256, 256);
  img.src = url;
  return sprite;
});

// Ảnh hoa thật: đặt flowers/1.png ... flowers/12.png (nền trong suốt).
// Có ảnh thì dùng ảnh, chưa có thì dùng hoa vẽ sẵn.
const photos = [];
for (let n = 1; n <= 12; n++) {
  const img = new Image();
  img.onload = () => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 256;
    const fit = 256 / Math.max(img.width, img.height);
    const w = img.width * fit,
      h = img.height * fit;
    sprite.getContext("2d").drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
    photos.push(sprite);
    document.querySelectorAll(".corner").forEach((el, i) => {
      if (i === (photos.length - 1) % 2) el.src = img.src;
    });
  };
  img.src = `flowers/${n}.png`;
}

const canvas = $("flowers");
const ctx = canvas.getContext("2d");
let dpr = 1;
function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2); // nét hơn trên điện thoại
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
}

function bloom(originX, originY) {
  const start = performance.now();
  let last = 0;

  const draw = (now) => {
    if (!calm) requestAnimationFrame(draw);
    const t = calm ? 1e6 : now - start;
    if (t > 2400 && now - last < 33) return; // đã đáp xong: 30 khung/giây là đủ
    last = now;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const f of flyers) {
      const p = Math.min((t - f.delay) / f.time, 1);
      if (p <= 0) continue;
      const q = p - 1;
      const e = 1 + 2.2 * q * q * q + 1.2 * q * q; // nảy nhẹ khi đáp
      const x = originX + (f.x * innerWidth - originX) * e;
      const y = originY + (f.y * innerHeight - originY) * e;
      // Gió thổi thành từng đợt, lan dần qua màn hình
      const wind =
        Math.sin(now / 800 + f.x * 4 + f.y * 3) * 0.11 +
        Math.sin(now / 270 + f.phase) * 0.035;
      const angle = (f.dir || 0) + f.spin * (1 - p) + (calm ? 0 : wind * p);
      const size = f.size * Math.max(e, 0.05) * dpr;
      const cos = Math.cos(angle),
        sin = Math.sin(angle);
      ctx.setTransform(cos, sin, -sin, cos, x * dpr, y * dpr);
      const art =
        !f.leaf && photos.length
          ? photos[Math.floor(f.phase * 100) % photos.length]
          : f.sprite;
      ctx.drawImage(
        f.sprig ? f.sprite : art,
        -size / 2,
        f.sprig ? -size : -size / 2,
        size,
        size,
      );
    }

    // Giữ chỗ đọc và nút bấm thoáng, chừa hai mép giấy cho hoa.
    if (phoneLayout.matches && !$("letter").hidden) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const id of ["scroll", "done"]) {
        const { left, top, width, height } = $(id).getBoundingClientRect();
        const inset = id === "scroll" ? 2 : 7;
        ctx.clearRect(left - inset, top - inset, width + 2 * inset, height + 2 * inset);
      }
    }
  };

  resize();
  addEventListener("resize", () => {
    resize();
    if (!$("letter").hidden) prepareFlowers();
    last = 0;
    if (calm) draw(performance.now());
  });
  // calm: chờ hình tải xong rồi vẽ một lần
  calm
    ? setTimeout(() => draw(performance.now()), 200)
    : requestAnimationFrame(draw);
}

// ----- Gõ chữ từ từ -----
function typeLetter() {
  const chars = Array.from(LETTER.normalize("NFC"));
  const text = $("text");
  let i = 0,
    timer;

  const finish = () => {
    clearTimeout(timer);
    i = chars.length;
    text.textContent = chars.join("");
    text.removeAttribute("aria-hidden");
    $("done").classList.add("show");
  };

  const step = () => {
    text.textContent = chars.slice(0, ++i).join("");
    $("scroll").scrollTop = $("scroll").scrollHeight;
    if (i >= chars.length) return finish();
    const last = chars[i - 1];
    timer = setTimeout(step, /[.!?\n]/.test(last) ? 280 : 45);
  };

  $("scroll").addEventListener("click", finish, { once: true });
  calm ? finish() : step();
}

// ----- Chuyển màn hình -----
function show(id, ready) {
  document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
  if (ready) ready(); // đo bố cục trước khi hiệu ứng làm lệch vị trí
  if (window.gsap && !calm)
    gsap.from("#" + id, {
      opacity: 0,
      y: 30,
      duration: 0.35,
      clearProps: "transform,opacity",
    });
}

$("envelope").addEventListener("click", () => {
  $("music").play().catch(() => {});
  const box = $("envelope").getBoundingClientRect();
  $("envelope").disabled = true;
  $("envelope").classList.add("open");

  // Thư hiện ngay khi nắp phong bì mở, hoa bay cùng lúc
  setTimeout(() => {
    show("letter", prepareFlowers);
    bloom(box.left + box.width / 2, box.top + box.height / 2);
    typeLetter();
  }, 250);
});

$("done").addEventListener("click", () => closeLetter());
$("again").addEventListener("click", () => location.reload());

// Hai bông hoa đính ở góc thư: mẫu đơn và hoa hồng
document
  .querySelectorAll(".corner")
  .forEach((img, i) => (img.src = i ? rose(colors[0]) : peony(colors[1])));

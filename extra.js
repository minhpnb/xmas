const EMAIL = "ng.tuanthanh1710@gmail.com";
const MUSIC = "music.mp3";

document.head.insertAdjacentHTML(
  "beforeend",
  '<link rel="stylesheet" href="extra.css">',
);

const music = new Audio(MUSIC);
music.loop = true;
const play = () =>
  music
    .play()
    .then(() => removeEventListener("pointerdown", play))
    .catch(() => {});
addEventListener("pointerdown", play);
play();

document.querySelector("main").insertAdjacentHTML(
  "beforeend",
  `
<section id="reply" class="screen" hidden>
  <div class="deco">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:-${i * 0.7}s">${["🎁", "❄️", "🔔", "⭐", "♥"][i % 5]}</i>`).join("")}</div>
  <div class="note">
    <h2>Cậu có muốn gửi gì cho tớ không?</h2><small>(cậu có thể bỏ trống nhé)</small>
    <textarea id="msg" placeholder="Viết cho tớ ở đây..."></textarea>
    <button id="send" class="btn">Gửi đi ✉</button><p id="err"></p>
  </div>
</section>`,
);

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("outbox")) || [];
  } catch {
    return [];
  }
};
let outbox = load(),
  sending = false;
const save = () => {
  try {
    localStorage.setItem("outbox", JSON.stringify(outbox));
  } catch {}
};
async function flush() {
  if (sending) return;
  sending = true;
  while (outbox.length) {
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(outbox[0]),
      });
      if (String((await res.json()).success) !== "true") break;
      outbox.shift();
      save();
    } catch {
      break;
    }
  }
  sending = false;
}
const mail = (subject, message) => {
  outbox.push({ _subject: subject, message });
  save();
  flush();
};
flush();
setInterval(flush, 15000);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function closeLetter() {
  $("done").disabled = true;
  $("flowers").classList.add("away");
  document
    .querySelector("#letter")
    .animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 900,
      fill: "forwards",
    });
  $("scroll").animate(
    [{ transform: "none" }, { transform: "scale(.1) rotate(-12deg)" }],
    { duration: 900, easing: "ease-in", fill: "forwards" },
  );
  await wait(1100);
  $("flowers").hidden = true;
  show("reply");
}

$("send").onclick = async () => {
  $("send").disabled = true;
  mail("Gửi lời nhắn", `Gửi lời nhắn '${$("msg").value}'`);
  document.querySelector(".note").classList.add("fly");
  await wait(600);
  document.body.classList.add("quiet");
  show("finale");
  playEnding();
};

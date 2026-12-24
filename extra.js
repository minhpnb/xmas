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
    <button id="send" class="btn" type="button">Gửi đi ✉</button><p id="err" role="status"></p>
  </div>
</section>`,
);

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

$("send").onclick = async (event) => {
  const button = event.currentTarget;
  if (button.disabled) return;

  const message = $("msg");
  const status = $("err");
  button.disabled = true;
  message.readOnly = true;
  status.textContent = "Đang gửi lời nhắn…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: "Gửi lời nhắn",
        message: `Gửi lời nhắn '${message.value}'`,
      }),
    });
    if (!response.ok || String((await response.json()).success) !== "true") {
      throw new Error("FormSubmit did not accept the submission");
    }
  } catch {
    status.textContent = "Cậu bấm Gửi đi để thử lại nhé.";
    message.readOnly = false;
    button.disabled = false;
    return;
  } finally {
    clearTimeout(timeout);
  }

  status.textContent = "";
  document.querySelector(".note").classList.add("fly");
  await wait(600);
  document.body.classList.add("quiet");
  show("finale");
  playEnding();
};

const title = document.getElementById("title");
const sticker = document.getElementById("sticker");
const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const confettiLayer = document.getElementById("confetti");

let noCount = 0;
let yesScale = 1;

const noTexts = [
  "No",
  "3leh la?? 🥺",
  "pleaseee… 🥹",
  "I will be very sad… 😔",
  "Last chance! 😭",
  "Ok you’re breaking my heart 💔",
  "Please say yes 😩",
  "Don’t do this to me 😢"
];

const stickers = [
  "sticker-1.gif",
  "sticker-0.gif",
  "sticker-2.gif",
  "sticker-3.gif",
  "sticker-4.gif",
   "sticker-3.gif",

];

function setStickerByNoCount(){
  const idx = Math.min(noCount, stickers.length - 1);
  sticker.src = stickers[idx];
}

function moveNoButton(){
  // يهرب داخل الشاشة
  const padding = 20;
  const maxX = window.innerWidth  - noBtn.offsetWidth  - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = `${Math.max(padding, x)}px`;
  noBtn.style.top  = `${Math.max(padding, y)}px`;
}

function makeYesBigger(){
  yesScale += 0.12;                 // كل مرة يكبر
  yesBtn.style.transform = `scale(${yesScale})`;
}

function updateNoText(){
  noCount++;
  const text = noTexts[Math.min(noCount, noTexts.length - 1)];
  noBtn.textContent = text;

  setStickerByNoCount();
  makeYesBigger();
}

function launchConfetti(){
  confettiLayer.innerHTML = "";
  const pieces = 160;

  for(let i=0;i<pieces;i++){
    const p = document.createElement("div");
    p.className = "confetti-piece";

    // random position + size
    const left = Math.random() * 100;
    const size = 6 + Math.random()*10;
    p.style.left = left + "vw";
    p.style.width = size + "px";
    p.style.height = (size * 1.2) + "px";

    // random color (بدون ما نثبت color واحد)
    const colors = ["#ff3b7a","#ffcc00","#7c3aed","#22c55e","#06b6d4","#f97316","#ffffff"];
    p.style.background = colors[Math.floor(Math.random()*colors.length)];

    // duration
    const duration = 1.8 + Math.random()*2.2;
    p.style.animationDuration = duration + "s";

    // delay
    p.style.animationDelay = (Math.random()*0.4) + "s";

    confettiLayer.appendChild(p);
  }

  // clean after
  setTimeout(()=> confettiLayer.innerHTML = "", 4500);
}

// Hover OR click on No (for mobile click helps)
noBtn.addEventListener("mouseover", () => {
  updateNoText();
  moveNoButton();
});
noBtn.addEventListener("click", () => {
  updateNoText();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  title.textContent = "Knew you would say yes! 🎉";
  title.textContent = "nheeeebbeeek! 🎉";
  sticker.src = "sticker-5.gif";
  noBtn.style.display = "none";
  yesBtn.style.display = "none";
  launchConfetti();
});

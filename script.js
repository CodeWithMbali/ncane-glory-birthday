function playMusic() {
  document.getElementById("bgMusic").play();
}

function revealMessage() {
  document.getElementById("message").classList.remove("hidden");
}

function saveWish() {
  const input = document.getElementById("wishInput");
  const message = document.getElementById("wishSaved");

  if (input.value.trim() === "") return;

  message.innerText = "Your wish has been released to the universe ✨💖";

  setTimeout(() => {
    input.value = "";
    message.innerText = "";
  }, 3000);
}


window.onload = () => {
  const savedWish = localStorage.getItem("birthdayWish");
  if (savedWish) {
    document.getElementById("wishInput").value = savedWish;
  }
};

function photoMessage(num) {
  const messages = [
    "Soft, strong, beautiful 💕",
    "A heart full of light ✨",
    "Grace in every moment 🌸",
    "Always glowing 💖",
    "So deeply loved 🌷",
    "Today is yours 🎂"
  ];
  alert(messages[num - 1]);
}

function balloons() {
  for (let i = 0; i < 40; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.innerHTML = "🎈";
    balloon.style.left = Math.random() * 100 + "vw";
    balloon.style.animationDuration = 3 + Math.random() * 3 + "s";
    document.body.appendChild(balloon);

    setTimeout(() => balloon.remove(), 6000);
  }
}

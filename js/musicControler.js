const musicPath = window.location.pathname.includes("/html/")
  ? "../assets/music/Pixel%20Petal%20Drift.mp3"
  : "assets/music/Pixel%20Petal%20Drift.mp3";

const audio = new Audio(musicPath);
const toggleButton = document.querySelector(".music-toggle");
const stopButton = document.querySelector(".music-stop");
const page = document.querySelector(".game-screen");

audio.loop = true;
audio.volume = 0.45;
audio.autoplay = true;
audio.preload = "auto";

function setMusicState(isPlaying) {
  page?.classList.toggle("music-playing", isPlaying);

  if (toggleButton) {
    toggleButton.textContent = isPlaying ? "\u23F8" : "\u25B6";
    toggleButton.classList.toggle("is-active", isPlaying);
    toggleButton.setAttribute(
      "aria-label",
      isPlaying ? "Pausar musica" : "Reproducir musica"
    );
  }
}

async function startMusic() {
  try {
    await audio.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
  }
}

async function toggleMusic() {
  if (audio.paused) {
    await startMusic();
    return;
  }

  audio.pause();
  setMusicState(false);
}

function stopMusic() {
  audio.pause();
  audio.currentTime = 0;
  setMusicState(false);
}

toggleButton?.addEventListener("click", toggleMusic);
stopButton?.addEventListener("click", stopMusic);
audio.addEventListener("ended", () => setMusicState(false));
audio.addEventListener("pause", () => setMusicState(false));
audio.addEventListener("play", () => setMusicState(true));

document.addEventListener("DOMContentLoaded", startMusic);
window.addEventListener("pointerdown", startMusic, { once: true });
window.addEventListener("keydown", startMusic, { once: true });

const backgroundVideo = document.querySelector(".hero-video");
const motionToggle = document.querySelector(".motion-toggle");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let visitorPaused = false;

async function updateBackground() {
  if (reducedMotion.matches) {
    backgroundVideo.pause();
    motionToggle.hidden = true;
    return;
  }

  if (visitorPaused) {
    motionToggle.hidden = false;
    return;
  }

  try {
    backgroundVideo.src ||= backgroundVideo.dataset.source;
    await backgroundVideo.play();
    motionToggle.hidden = reducedMotion.matches;
  } catch {
    motionToggle.hidden = true;
  }
}

backgroundVideo.addEventListener("play", () => {
  motionToggle.textContent = "Pause background video";
});

backgroundVideo.addEventListener("pause", () => {
  motionToggle.textContent = "Play background video";
});

motionToggle.addEventListener("click", () => {
  visitorPaused = !backgroundVideo.paused;
  if (visitorPaused) {
    backgroundVideo.pause();
  } else {
    updateBackground();
  }
});

reducedMotion.addEventListener("change", updateBackground);
updateBackground();

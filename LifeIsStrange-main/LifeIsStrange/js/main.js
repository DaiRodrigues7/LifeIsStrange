const video = document.getElementById("introVideo");
const loader = document.getElementById("video-intro-container");
const soundBtn = document.getElementById("enableSound");

soundBtn.addEventListener("click", () => {
  video.muted = false;
  video.volume = 1;
  soundBtn.style.display = "none";
});

video.onended = () => {
  loader.classList.add("hidden");
};
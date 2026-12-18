const video = document.querySelector("video");
const velocidad = document.getElementById("velocidad");

velocidad.addEventListener("change", () => {
    video.playbackRate = Number(velocidad.value);
});

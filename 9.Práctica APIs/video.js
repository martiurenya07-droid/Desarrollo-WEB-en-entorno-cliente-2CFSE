const video = document.querySelector("video");
const duracion = document.getElementById("duracion");

video.addEventListener("click", async () => {
    if (video.paused) {
        try {
            await video.play();
        } catch {
            duracion.textContent = "No se ha podido reproducir el vídeo.";
        }
    } else {
        video.pause();
    }
});

video.addEventListener("contextmenu", (evento) => {
    evento.preventDefault();
    if (Number.isFinite(video.duration)) {
        const minutos = Math.floor(video.duration / 60);
        const segundos = Math.floor(video.duration % 60);
        duracion.textContent = "Duración total: " + minutos + " min " + segundos + " s";
    } else {
        duracion.textContent = "La duración aún no está disponible.";
    }
});

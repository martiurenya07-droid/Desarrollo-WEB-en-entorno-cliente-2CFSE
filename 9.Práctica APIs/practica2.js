const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const descargar = document.getElementById("descargar");
const vista = document.getElementById("vista");
const estado = document.getElementById("estado");
let grabador;

iniciar.addEventListener("click", async () => {
    iniciar.disabled = true;
    let flujo;
    try {
        flujo = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        grabador = new MediaRecorder(flujo);
        const partes = [];
        grabador.addEventListener("dataavailable", (evento) => {
            if (evento.data.size > 0) partes.push(evento.data);
        });
        grabador.addEventListener("stop", () => {
            flujo.getTracks().forEach((pista) => pista.stop());
            vista.srcObject = null;
            iniciar.disabled = false;
            detener.disabled = true;
            if (partes.length === 0) {
                estado.textContent = "No se ha obtenido ninguna grabación.";
                return;
            }
            const tipo = partes[0].type;
            const archivo = new Blob(partes, { type: tipo });
            if (descargar.href) URL.revokeObjectURL(descargar.href);
            descargar.href = URL.createObjectURL(archivo);
            descargar.download = tipo.includes("mp4") ? "captura.mp4" : "captura.webm";
            descargar.hidden = false;
            estado.textContent = "Captura terminada.";
        });
        grabador.start();
        vista.srcObject = flujo;
        descargar.hidden = true;
        detener.disabled = false;
        estado.textContent = "Grabando…";
    } catch {
        if (flujo) flujo.getTracks().forEach((pista) => pista.stop());
        iniciar.disabled = false;
        estado.textContent =
            "No se ha podido iniciar la captura. Comprueba la cámara, el micrófono y sus permisos.";
    }
});

detener.addEventListener("click", () => {
    detener.disabled = true;
    if (grabador.state !== "inactive") grabador.stop();
});

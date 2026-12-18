const cuenta = document.getElementById("cuenta");
const permitir = document.getElementById("permitir");
const estado = document.getElementById("estado");
let segundos = 5;
let avisoEnviado = false;

function timeout(ms) {
    return new Promise((resolver) => setTimeout(resolver, ms));
}

function comprobarAviso() {
    if (!("Notification" in window)) {
        estado.textContent = "Este navegador no admite notificaciones.";
        return;
    }
    permitir.hidden = Notification.permission !== "default";
    if (Notification.permission === "denied") {
        estado.textContent = "Activa las notificaciones en los permisos del sitio.";
    } else if (Notification.permission === "granted" && segundos === 0 && !avisoEnviado) {
        try {
            const aviso = new Notification("Nuevo vídeo", {
                body: "Haz clic para ver el vídeo que se acaba de publicar.",
            });
            avisoEnviado = true;
            aviso.addEventListener("click", () => {
                aviso.close();
                window.focus();
                window.location.href = "video.html";
            });
        } catch {
            estado.textContent = "No se ha podido mostrar la notificación.";
        }
    }
}

permitir.addEventListener("click", async () => {
    try {
        await Notification.requestPermission();
        comprobarAviso();
    } catch {
        estado.textContent = "No se ha podido solicitar el permiso.";
    }
});

async function cuentaAtras() {
    comprobarAviso();
    while (segundos > 0) {
        await timeout(1000);
        segundos--;
        cuenta.textContent = segundos;
    }
    comprobarAviso();
}

cuentaAtras();

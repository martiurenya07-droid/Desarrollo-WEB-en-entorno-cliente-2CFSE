const estado = document.getElementById("estado");

document.getElementById("mostrar").addEventListener("click", async () => {
    if (!("Notification" in window)) {
        estado.textContent = "Este navegador no admite notificaciones.";
        return;
    }
    try {
        let permiso = Notification.permission;
        if (permiso === "default") permiso = await Notification.requestPermission();
        if (permiso === "granted") {
            new Notification("Práctica de APIs", {
                body: "Has pulsado el botón de notificación.",
                icon: "icono.png",
            });
            estado.textContent = "";
        } else {
            estado.textContent = "Necesitas permitir las notificaciones en el navegador.";
        }
    } catch {
        estado.textContent = "No se ha podido mostrar la notificación.";
    }
});

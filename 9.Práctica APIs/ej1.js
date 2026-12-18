const estado = document.getElementById("estado");

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (posicion) => {
            const latitud = posicion.coords.latitude;
            if (latitud > 0) {
                document.body.style.backgroundColor = "blue";
            } else if (latitud < 0) {
                document.body.style.backgroundColor = "green";
            } else {
                document.body.style.backgroundColor = "yellow";
            }
            document.body.classList.toggle("claro", latitud !== 0);
            estado.textContent = "Latitud: " + latitud;
        },
        () => {
            estado.textContent = "No se ha podido obtener tu ubicación.";
        },
    );
} else {
    estado.textContent = "Este navegador no admite geolocalización.";
}

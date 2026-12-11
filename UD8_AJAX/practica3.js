const boton = document.getElementById("cargar");

boton.addEventListener("click", async () => {
    const clave = document.getElementById("clave").value.trim();
    const error = document.getElementById("error");
    error.textContent = "";
    if (!clave) {
        error.textContent = "Introduce tu API Key";
        return;
    }
    boton.disabled = true;
    try {
        const respuesta = await fetch(
            "https://opendata.aemet.es/opendata/api/mapasygraficos/analisis?apikey=" +
                encodeURIComponent(clave)
        );
        if (!respuesta.ok) throw new Error(respuesta.status);
        const datos = await respuesta.json();
        if (!datos.datos) throw new Error(datos.descripcion || "No hay mapa");

        const imagen = await fetch(datos.datos);
        if (!imagen.ok) throw new Error(imagen.status);
        const blob = await imagen.blob();
        const url = URL.createObjectURL(blob);
        const mapa = document.getElementById("mapa");
        mapa.onload = () => {
            mapa.hidden = false;
            document.getElementById("formulario").hidden = true;
            URL.revokeObjectURL(url);
        };
        mapa.onerror = () => {
            error.textContent = "No se pudo cargar el mapa";
            URL.revokeObjectURL(url);
        };
        mapa.src = url;
    } catch (e) {
        error.textContent = "Error al cargar el mapa: " + e.message;
    } finally {
        boton.disabled = false;
    }
});

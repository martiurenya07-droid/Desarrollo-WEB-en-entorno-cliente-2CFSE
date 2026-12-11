const boton = document.getElementById("buscar");
boton.addEventListener("click", async () => {
    const id = document.getElementById("idProducto").value.trim();
    const producto = document.getElementById("producto");
    const post = document.getElementById("post");
    const status = document.getElementById("status");
    producto.textContent = post.textContent = status.textContent = "";
    if (!id) {
        status.textContent = "Introduce un ID";
        return;
    }
    boton.disabled = true;
    status.textContent = "Cargando...";
    try {
        const respuesta = await fetch("https://dummyjson.com/products/" + encodeURIComponent(/^\d+$/.test(id) ? id : "id-invalido"));
        if (!respuesta.ok) {
            status.textContent = "Status GET: " + respuesta.status;
            return;
        }
        const datos = await respuesta.json();
        const objeto = { id: datos.id, title: datos.title, price: datos.price };
        producto.textContent = `ID: ${objeto.id} | Título: ${objeto.title} | Precio: ${objeto.price}`;
        const envio = await fetch("https://httpbin.org/post", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(objeto),
        });
        if (!envio.ok) {
            status.textContent = "Status POST: " + envio.status;
            return;
        }
        const resultado = await envio.json();
        post.textContent = "Título devuelto por POST: " + resultado.json.title;
        status.textContent = "Status: " + envio.status;
    } catch (error) {
        status.textContent = "Error al realizar la petición: " + error.message;
    } finally {
        boton.disabled = false;
    }
});

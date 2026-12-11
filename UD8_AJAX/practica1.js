fetch("https://randomuser.me/api/")
    .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
    })
    .then((datos) => {
        const u = datos.results[0];
        const foto = document.getElementById("foto");
        foto.src = u.picture.large;
        foto.hidden = false;
        document.getElementById("nombre").textContent = "Nombre: " + u.name.first;
        document.getElementById("apellido").textContent = "Apellido: " + u.name.last;
        document.getElementById("email").textContent = "Email: " + u.email;
        document.getElementById("direccion").textContent =
            "Dirección: " + u.location.street.name + ", " + u.location.street.number;
        document.getElementById("estado").textContent = "Estado: " + u.location.state;
    })
    .catch(() => (document.getElementById("error").textContent = "Error al cargar los datos"));

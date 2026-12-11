const apiKey = "";
const opciones = { headers: apiKey ? { "x-api-key": apiKey } : {} };

fetch("https://reqres.in/api/users?page=1", opciones)
    .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
    })
    .then((datos) => {
        datos.data.forEach((usuario) => {
            const li = document.createElement("li");
            li.textContent = usuario.first_name + " - " + usuario.email;
            document.getElementById("usuarios").appendChild(li);
        });
    })
    .catch((error) => {
        document.getElementById("error").textContent = "Error al cargar los datos";
        console.error(error);
    });

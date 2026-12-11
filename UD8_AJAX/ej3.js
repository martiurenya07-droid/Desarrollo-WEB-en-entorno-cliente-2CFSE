const apiKey = "";
const opciones = { headers: apiKey ? { "x-api-key": apiKey } : {} };

function cargar(url) {
    document.getElementById("normal").disabled = true;
    document.getElementById("fallo").disabled = true;
    document.getElementById("usuarios").replaceChildren();
    document.getElementById("error").textContent = "";
    fetch(url, opciones)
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
        .catch(() => {
            document.getElementById("error").textContent = "Error al cargar los datos";
        })
        .finally(() => {
            document.getElementById("normal").disabled = false;
            document.getElementById("fallo").disabled = false;
        });
}
const url = "https://reqres.in/api/users?page=1";
document.getElementById("normal").onclick = () => cargar(url);
document.getElementById("fallo").onclick = () => cargar("https://reqres.in/api/ruta-inexistente");
cargar(url);

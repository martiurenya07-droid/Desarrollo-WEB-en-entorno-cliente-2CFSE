const apiKey = "";
const opciones = { headers: apiKey ? { "x-api-key": apiKey } : {} };

fetch("https://reqres.in/api/users?page=1", opciones)
    .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
    })
    .then((datos) => console.log(datos))
    .catch((error) => {
        document.getElementById("error").textContent = "Error al realizar la petición: " + error.message;
        console.error(error);
    });

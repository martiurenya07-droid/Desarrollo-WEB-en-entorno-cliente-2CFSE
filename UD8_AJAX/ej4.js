const apiKey = "";
const opciones = { headers: apiKey ? { "x-api-key": apiKey } : {} };

fetch("https://reqres.in/api/users", {
    method: "POST",
    headers: { ...opciones.headers, "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Ana", job: "Programadora" }),
})
    .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
    })
    .then((datos) => console.log(datos))
    .catch((error) => {
        document.getElementById("error").textContent = "Error al realizar la petición: " + error.message;
        console.error(error);
    });

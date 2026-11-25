const form = document.querySelector("#formObjeto");
const objeto = document.querySelector("#objeto");
const estado = document.querySelector("#estado");
const galeria = document.querySelector("#galeria");
form.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault();
        const nombre = objeto.value;
        const prompt = `Genera ${nombre} para un videojuego dirigido a +18 años. Ilustración 3D. Objeto centrado. Fondo claro y sencillo. Sin palabras ni letras. `;
        estado.textContent = `Generando ${nombre}...`;
        try {
            const response = await fetch(
                "api/imagen.php",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ prompt: prompt })
                }
            );
            const datos = await response.json();
            if (!response.ok) {
                throw new Error(datos.error ?? "Error");
            }
            const tarjeta = document.createElement("div");
            tarjeta.className = "recurso";
            const titulo = document.createElement("h3");
            titulo.textContent = nombre;
            const img = document.createElement("img");
            img.src = `data:${datos.mime};base64,` + datos.image;
            tarjeta.appendChild(titulo);
            tarjeta.appendChild(img);
            galeria.prepend(tarjeta);
            estado.textContent = "";
        } catch (error) {
            estado.textContent = "ERROR: " + error.message;
        }
    }
);
const form = document.querySelector("#formPersonaje");
const personaje = document.querySelector("#personaje");
const lugar = document.querySelector("#lugar");
const estilo = document.querySelector("#estilo");
const estado = document.querySelector("#estado");
const promptMostrado = document.querySelector("#promptMostrado");
const imagen = document.querySelector("#imagen");
form.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault();
        const prompt = `Genera una ilustración de:${personaje.value}.Lugar:
${lugar.value}.Estilo:
${estilo.value}.La imagen pertenece a un videojuego educativo dirigido a niños de 8 años.El
personaje debe resultar amable y apropiado para público infantil.
Fondo sencillo.Sin texto escrito.`;
        promptMostrado.textContent = prompt;
        estado.textContent = "Generando...";
        imagen.removeAttribute("src");
        const boton = form.querySelector("button[type='submit']");
        boton.disabled = true;
        try {
            const response = await fetch(
                "api/imagen.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ prompt: prompt })
            }
            );
            const datos = await response.json();
            if (!response.ok) {
                throw new Error(datos.error ?? "Error generando imagen");
            }
            imagen.src = `data:${datos.mime};base64,` + datos.image;
            estado.textContent = "Imagen preparada.";
        } catch (error) {
            estado.textContent = "ERROR: " + error.message;
        } finally {
            boton.disabled = false;
        }
    });
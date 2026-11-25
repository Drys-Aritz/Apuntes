const prompts = [
    "Genera un mostruo.","Genera un dios supremo.",
        `Genera un un titan. Ilustración infantil 3D. Vista frontal.
Fondo sencillo. estilo realista cripy.Sin texto escrito.`];
const boton = document.querySelector("#comparar");
const estado = document.querySelector("#estado");
const resultados = document.querySelector("#resultados");
boton.addEventListener("click",
    async () => {
        resultados.innerHTML = "";
        boton.disabled = true;
        try {
            for (let i = 0; i < prompts.length; i++) {
                estado.textContent =
                    `Generando versión ${i + 1}...`;
                const response = await fetch(
                    "api/imagen.php",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ prompt: prompts[i] })
                    }
                );
                const datos = await response.json();
                if (!response.ok) {
                    throw new Error(datos.error ?? "Error");
                }
                const caja = document.createElement("div");
                caja.className = "resultado";
                const texto = document.createElement("pre");
                texto.textContent = prompts[i];
                const img = document.createElement("img");
                img.src = `data:${datos.mime};base64,` + datos.image;
                caja.appendChild(texto);
                caja.appendChild(img);
                resultados.appendChild(caja);
            }
            estado.textContent = "Comparación terminada.";
        } catch (error) {
            estado.textContent = "ERROR: " + error.message;
        } finally {
            boton.disabled = false;
        }
    });
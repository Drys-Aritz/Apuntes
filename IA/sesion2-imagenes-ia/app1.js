const boton = document.querySelector("#botonGenerar");
const estado = document.querySelector("#estado");
const imagen = document.querySelector("#imagen");
boton.addEventListener("click",
    async () => {
        estado.textContent =
            "Generando imagen..."; imagen.removeAttribute("src");
        boton.disabled = true;
        try {
            const response = await fetch("api/imagen.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" }, body:
                    JSON.stringify({
                        prompt: "Ilustración 3D de una " +
                            "restaurante, que sea el McDonald's vs burger king, pero esten luchando a muerte" + "Estilo comic, " + "llamativo. " + "Sin texto escrito."
                    })
            });
            const datos = await response.json();
            if (!response.ok) {
                throw new Error(
                    datos.error
                    ?? "Error desconocido"
                );
            }
            imagen.src =
                `data:${datos.mime};base64,`
                + datos.image;
            estado.textContent =
                "Imagen generada.";
        } catch (error) {
            estado.textContent =
                "ERROR: " + error.message;
        } finally {
            boton.disabled = false;
        }
    }
);

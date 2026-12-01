const form = document.querySelector("#formAudio");
const texto = document.querySelector("#texto");
const estado = document.querySelector("#estado");
const audio = document.querySelector("#audio");
let urlActual = null;

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!texto.value.trim()) {
        estado.textContent = "Debes escribir un texto.";
        return;
    }
    const boton = form.querySelector("button[type='submit']");
    boton.disabled = true;
    estado.textContent = "Generando voz...";
    try {
        const response = await fetch("api/audio.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texto: texto.value })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error ?? "Error");
        }
        const blob = await response.blob();
        if (urlActual) URL.revokeObjectURL(urlActual);
        urlActual = URL.createObjectURL(blob);
        audio.src = urlActual;
        estado.textContent = "Audio preparado.";
    } catch (error) {
        estado.textContent = "ERROR: " + error.message;
    } finally {
        boton.disabled = false;
    }
});

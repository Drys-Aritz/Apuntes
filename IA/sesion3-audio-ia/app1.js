const boton = document.querySelector("#generar");
const estado = document.querySelector("#estado");
const audio = document.querySelector("#audio");
let audioUrlAnterior = null;
boton.addEventListener("click", async () => {
    boton.disabled = true;
    estado.textContent = "Generando audio...";
    try {
        const response = await fetch("api/audio.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                texto: "Bienvenido a la biblioteca."
            })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error ?? "Error");
        }
        const blob = await response.blob();
        if (audioUrlAnterior) {
            URL.revokeObjectURL(audioUrlAnterior);
        }
        audioUrlAnterior = URL.createObjectURL(blob);
        audio.src = audioUrlAnterior;
        estado.textContent = "Audio generado.";
        await audio.play();
    } catch (error) {
        estado.textContent = "ERROR: " + error.message;
    } finally {
        boton.disabled = false;
    }
});
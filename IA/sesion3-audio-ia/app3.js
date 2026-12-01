const botones = document.querySelectorAll(".mensaje");
const estado = document.querySelector("#estado");
const audio = document.querySelector("#audio");
let urlActual = null;
botones.forEach((boton) => {
    boton.addEventListener("click", async () => {
        const texto = boton.dataset.texto;
        botones.forEach(b => b.disabled = true);
        estado.textContent = "Generando audio...";
        try {
            const response = await fetch("api/audio.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ texto: texto })
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error ?? "Error");
            }
            const blob = await response.blob();
            if (urlActual) URL.revokeObjectURL(urlActual);
            urlActual = URL.createObjectURL(blob);
            audio.src = urlActual;
            await audio.play();
            estado.textContent = "";
        } catch (error) {
            estado.textContent = "ERROR: " + error.message;
        } finally {
            botones.forEach(b => b.disabled = false);
        }
    });
});
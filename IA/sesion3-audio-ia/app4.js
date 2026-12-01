const form = document.querySelector("#formPregunta");
const tema = document.querySelector("#tema");
const estado = document.querySelector("#estado");
const pregunta = document.querySelector("#pregunta");
const opciones = document.querySelector("#opciones");
const escuchar = document.querySelector("#escuchar");
const audio = document.querySelector("#audio");
const botonGenerar = form.querySelector("button[type='submit']");

let preguntaActual = null;
let audioUrl = null;

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    botonGenerar.disabled = true;
    escuchar.hidden = true;
    pregunta.textContent = "";
    opciones.replaceChildren();
    estado.textContent = "Generando pregunta...";

    try {
        const response = await fetch("api/pregunta.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ tema: tema.value })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error ?? "Error");
        }

        preguntaActual = await response.json();
        if (!preguntaActual.pregunta || !Array.isArray(preguntaActual.opciones)) {
            throw new Error("La respuesta de la IA no tiene el formato esperado.");
        }

        pregunta.textContent = preguntaActual.pregunta;
        preguntaActual.opciones.forEach((opcion, indice) => {
            const botonOpcion = document.createElement("button");
            botonOpcion.type = "button";
            botonOpcion.textContent = opcion;
            botonOpcion.addEventListener("click", () => {
                estado.textContent = indice === preguntaActual.correcta
                    ? "¡Correcto!"
                    : `No es correcta. Pista: ${preguntaActual.pista}`;
            });
            opciones.append(botonOpcion, document.createTextNode(" "));
        });

        escuchar.hidden = false;
        estado.textContent = "Elige una respuesta o escucha la pregunta.";
    } catch (error) {
        estado.textContent = "ERROR: " + error.message;
    } finally {
        botonGenerar.disabled = false;
    }
});

escuchar.addEventListener("click", async () => {
    if (!preguntaActual) return;
    escuchar.disabled = true;
    estado.textContent = "Generando voz...";
    try {
        const response = await fetch("api/audio.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                texto: preguntaActual.pregunta
            })
        });
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error ?? "Error");
        }
        const blob = await response.blob();
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        audioUrl = URL.createObjectURL(blob);
        audio.src = audioUrl;
        await audio.play();
        estado.textContent = "";
    } catch (error) {
        estado.textContent = "ERROR: " + error.message;
    } finally {
        escuchar.disabled = false;
    }
});

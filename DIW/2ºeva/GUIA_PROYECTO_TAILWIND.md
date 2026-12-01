# Crear y arrancar un proyecto con Tailwind CSS

Esta guía explica cómo preparar un proyecto Vite con Tailwind CSS 4 y usar el `index.html` de `EjercicioLandingPage`.

## 1. Comprobar que Node.js y npm están instalados

Abre una terminal en Visual Studio Code y ejecuta:

```powershell
node -v
npm -v
```

Si alguno de los comandos no se reconoce, instala Node.js LTS y vuelve a abrir la terminal.

## 2. Crear el proyecto

Desde la carpeta donde quieras guardar el proyecto, ejecuta:

```powershell
npm create vite@latest EjercicioLandingPage -- --template vanilla
cd .\EjercicioLandingPage
npm install
```

Si ya tienes creada la carpeta del proyecto, entra en ella y ejecuta `npm install`:

```powershell
cd .\DIW\2ºeva\EjercicioLandingPage
npm install
npm install -D vite
npm pkg set scripts.dev="vite" scripts.build="vite build" scripts.preview="vite preview"
```

Estos últimos dos comandos añaden Vite y sus comandos de desarrollo, compilación y previsualización al proyecto existente.

## 3. Instalar Tailwind CSS

Dentro de la carpeta del proyecto, ejecuta:

```powershell
npm install tailwindcss @tailwindcss/vite
```

## 4. Configurar el plugin de Vite

Crea o modifica `vite.config.js` en la raíz del proyecto:

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

## 5. Preparar el CSS

Crea la carpeta `src` si todavía no existe. Dentro, crea `style.css` con este contenido:

```css
@import "tailwindcss";
```

El `index.html` de este ejercicio ya enlaza ese archivo:

```html
<link href="/src/style.css" rel="stylesheet">
```

## 6. Colocar el HTML

Guarda el HTML del ejercicio como `index.html` en la raíz del proyecto, al mismo nivel que `package.json` y `vite.config.js`. No lo pongas dentro de `src`.

La estructura debe quedar así:

```text
EjercicioLandingPage/
├── index.html
├── package.json
├── vite.config.js
└── src/
    └── style.css
```

## 7. Arrancar el proyecto

Desde la raíz del proyecto, ejecuta:

```powershell
npm run dev
```

Abre en el navegador la dirección que indique Vite en la terminal, normalmente `http://localhost:5173/`. Para detener el servidor, vuelve a la terminal y pulsa `Ctrl+C`.

No uses Live Server para este proyecto: arráncalo con `npm run dev` para que Vite procese Tailwind.

## 8. Completar y comprobar el ejercicio

El HTML incluye atributos `class` vacíos y comentarios `TODO`: añade ahí las clases de Tailwind que pide cada sección. Guarda los cambios y comprueba la página en el navegador; Vite actualizará el resultado automáticamente.

Antes de entregar, comprueba que la compilación termina correctamente:

```powershell
npm run build
```

El resultado de producción se genera en la carpeta `dist`.

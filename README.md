# Front: la página web

Es lo que ve la persona: elige un archivo, pulsa un botón y obtiene su ficha
descriptiva. El trabajo lo hace el *back*; esta página solo pregunta y muestra.

Está hecha con React, que permite construir la página por piezas.

## Dónde está cada cosa

| Archivo | Para qué sirve |
|---|---|
| `src/App.jsx` | La página completa y sus tres pestañas |
| `src/Codigo.jsx` | Pestaña "Código": une el formulario y el resultado |
| `src/Formulario.jsx` | Donde se sube el archivo o se pega el texto |
| `src/Resultado.jsx` | Los metadatos, el formato y el botón de descargar | 
| `src/Validacion.jsx` | El recuadro que dice si se siguen las normas de DCAT-AP |
| `src/Bombilla.jsx` | La bombilla que indica si el back está encendido |
| `src/api.js` | Las llamadas al back |
| `src/estilos.css` | Colores, tamaños y márgenes |
| `src/main.jsx` | Arranca la página |
| `index.html` | La hoja en blanco donde se dibuja la página |
| `package.json` | Programas de otras personas que necesitamos |
| `vite.config.js` | Prepara el código para que lo entienda el navegador |
| `Dockerfile` | La receta para empaquetar la web y que funcione en cualquier ordenador |
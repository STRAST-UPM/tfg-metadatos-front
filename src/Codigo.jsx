// QUÉ ES: la pestaña "Código". Une tres pasos: recoger los datos (Formulario),
// pedir los metadatos al back (api.js) y enseñarlos (Resultado).
//
// useState sirve para que la página recuerde algo. Cuando ese algo cambia, React
// vuelve a dibujar la página él solo.

import { useState } from "react";
import Formulario from "./Formulario.jsx";
import Resultado from "./Resultado.jsx";
import { generarMetadatos } from "./api.js";

export default function Codigo() {
  const [resultado, setResultado] = useState(null);   // lo que ha respondido el back
  const [error, setError] = useState("");
  const [generando, setGenerando] = useState(false);  // ¿estamos esperando respuesta?

  async function generar(datos) {
    setGenerando(true);
    setError("");
    setResultado(null);
    try {
      const respuesta = await generarMetadatos(datos);
      const nombre = datos.get("archivo").name.replace(/\.[^.]+$/, "");   // "notas.csv" -> "notas"
      setResultado({ ...respuesta, nombre });
    } catch (fallo) {
      setError(fallo.message);
    }
    setGenerando(false);
  }

  return (
    <>
      <Formulario alEnviar={generar} generando={generando} />
      {error && <p role="alert">{error}</p>}
      {resultado && <Resultado datos={resultado} />}
    </>
  );
}
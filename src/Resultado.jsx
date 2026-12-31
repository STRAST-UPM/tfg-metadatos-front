// QUÉ ES: el resultado. Muestra los metadatos, deja elegir el formato y
// descargarlos, y debajo enseña si siguen las normas (Validacion.jsx).

import { useState } from "react";
import Validacion from "./Validacion.jsx";

// Formatos en los que se puede descargar
const FORMATOS = {
  jsonld: { nombre: "JSON-LD", extension: ".jsonld" },
  turtle: { nombre: "Turtle", extension: ".ttl" },
  rdfxml: { nombre: "RDF/XML", extension: ".rdf" },
};

export default function Resultado({ datos }) {
  const [formato, setFormato] = useState("jsonld");   // formato elegido
  const archivo = datos.nombre + FORMATOS[formato].extension;
  const texto = datos.formatos[formato];

  // Crea un archivo con el texto que se ve en pantalla y lo descarga
  function descargar() {
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([texto]));
    enlace.download = archivo;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  }

  return (
    <>
      <section>
        <h2>{archivo}</h2>
        <label>
          Formato
          <select value={formato} onChange={evento => setFormato(evento.target.value)}>
            {Object.entries(FORMATOS).map(([clave, f]) => <option key={clave} value={clave}>{f.nombre}</option>)}
          </select>
        </label>
        <button onClick={descargar}>Descargar</button>
        <pre>{texto}</pre>
      </section>
      <Validacion datos={datos.validacion} />
    </>
  );
}
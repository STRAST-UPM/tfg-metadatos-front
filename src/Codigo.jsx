// QUÉ ES: la pestaña "Código". Tiene el formulario y, debajo, el resultado.
//
// useState sirve para que la página recuerde algo (por ejemplo, el resultado).
// Cuando ese algo cambia, React vuelve a dibujar la página él solo.

import { useState } from "react";
import Validacion from "./Validacion.jsx";
import { generarMetadatos } from "./api.js";

// Formatos en los que se puede descargar el resultado
const FORMATOS = {
  jsonld: { nombre: "JSON-LD", extension: ".jsonld" },
  turtle: { nombre: "Turtle", extension: ".ttl" },
  rdfxml: { nombre: "RDF/XML", extension: ".rdf" },
};

export default function Codigo() {
  const [pegar, setPegar] = useState(false);          // ¿pegar texto o subir un archivo?
  const [formato, setFormato] = useState("jsonld");   // formato elegido
  const [resultado, setResultado] = useState(null);   // lo que ha respondido el back
  const [error, setError] = useState("");
  const [generando, setGenerando] = useState(false);  // ¿estamos esperando respuesta?

  // Se ejecuta al pulsar "Generar metadatos"
  async function enviar(evento) {
    evento.preventDefault();   // evita que el navegador recargue la página
    const datos = new FormData(evento.currentTarget);   // lo escrito en el formulario

    // El back siempre espera un archivo: si han pegado texto, lo convertimos en uno
    if (pegar) {
      const tipo = datos.get("tipo");
      const nombre = datos.get("nombre").trim();
      datos.set("archivo", new File([datos.get("texto")], nombre.endsWith(tipo) ? nombre : nombre + tipo));
    }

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

  // Crea un archivo con el texto que se ve en pantalla y lo descarga
  function descargar() {
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([resultado.formatos[formato]]));
    enlace.download = resultado.nombre + FORMATOS[formato].extension;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  }

  return (
    <>
      {/* el "name" de cada casilla es el nombre con el que el back recibe el dato */}
      <form onSubmit={enviar}>
        <fieldset>
          <legend>Datos</legend>
          <label><input type="radio" checked={!pegar} onChange={() => setPegar(false)} /> Subir un archivo</label>
          <label><input type="radio" checked={pegar} onChange={() => setPegar(true)} /> Pegar texto</label>
        </fieldset>

        {pegar ? (
          <>
            <label>
              Texto
              <textarea name="texto" rows="8" required />
            </label>
            <label>
              Tipo de datos
              <select name="tipo">
                <option value=".csv">CSV (tabla)</option>
                <option value=".json">JSON</option>
                <option value=".geojson">GeoJSON</option>
                <option value=".xml">XML</option>
                <option value=".txt">Texto</option>
              </select>
            </label>
            <label>
              Nombre
              <input name="nombre" required />
              <small>Se usará como título, por ejemplo: temperaturas-madrid.</small>
            </label>
          </>
        ) : (
          <label>
            Archivo del dataset
            <input type="file" name="archivo" required />
          </label>
        )}

        <label>
          Dirección web del dataset
          <input type="url" name="url" placeholder="https://..." required />
          <small>Solo se copia en los metadatos como identificador. La herramienta no la visita.</small>
        </label>
        <button disabled={generando}>{generando ? "Generando..." : "Generar metadatos"}</button>
      </form>

      {error && <p role="alert">{error}</p>}

      {/* esto solo aparece cuando ya hay un resultado */}
      {resultado && (
        <>
          <section>
            <h2>{resultado.nombre + FORMATOS[formato].extension}</h2>
            <label>
              Formato
              <select value={formato} onChange={evento => setFormato(evento.target.value)}>
                {Object.entries(FORMATOS).map(([clave, f]) => <option key={clave} value={clave}>{f.nombre}</option>)}
              </select>
            </label>
            <button onClick={descargar}>Descargar</button>
            <pre>{resultado.formatos[formato]}</pre>
          </section>
          <Validacion datos={resultado.validacion} />
        </>
      )}
    </>
  );
}
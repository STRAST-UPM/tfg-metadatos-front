// QUÉ ES: el formulario donde se dan los datos, subiendo un archivo o pegando texto.
//
// No genera nada: cuando se pulsa el botón, entrega lo escrito a quien lo haya
// puesto en la página (por ejemplo, la pestaña "Código") mediante "alEnviar".

import { useRef, useState } from "react";

export default function Formulario({ alEnviar, generando }) {
  const [pegar, setPegar] = useState(false);   // ¿pegar texto o subir un archivo?
  const [hayArchivo, setHayArchivo] = useState(false);
  const casillaArchivo = useRef(null);         // para poder vaciar la casilla del archivo

  // Cambia entre subir y pegar. Al cambiar, la casilla del archivo empieza vacía
  function elegirModo(quierePegar) {
    setPegar(quierePegar);
    setHayArchivo(false);
  }

  function quitarArchivo() {
    casillaArchivo.current.value = "";
    setHayArchivo(false);
  }

  // Se ejecuta al pulsar "Generar metadatos"
  function enviar(evento) {
    evento.preventDefault();   // evita que el navegador recargue la página
    const datos = new FormData(evento.currentTarget);   // lo escrito en el formulario

    // El back siempre espera un archivo: si han pegado texto, lo convertimos en uno
    if (pegar) {
      const tipo = datos.get("tipo");
      const nombre = datos.get("nombre").trim();
      datos.set("archivo", new File([datos.get("texto")], nombre.endsWith(tipo) ? nombre : nombre + tipo));
    }
    alEnviar(datos);
  }

  // el "name" de cada casilla es el nombre con el que el back recibe el dato
  return (
    <form onSubmit={enviar}>
      <fieldset>
        <legend>Datos</legend>
        <label><input type="radio" checked={!pegar} onChange={() => elegirModo(false)} /> Subir un archivo</label>
        <label><input type="radio" checked={pegar} onChange={() => elegirModo(true)} /> Pegar texto</label>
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
        <>
          <label>
            Archivo del dataset
            <input type="file" name="archivo" required ref={casillaArchivo}
              onChange={evento => setHayArchivo(evento.target.files.length > 0)} />
          </label>
          {hayArchivo && <button type="button" className="quitar" onClick={quitarArchivo}>Quitar archivo</button>}
        </>
      )}

      <label>
        ¿Dónde están publicados estos datos? (opcional)
        <input type="url" name="url" placeholder="https://..." />
        <small>La página de la que los has sacado. Si no están publicados, déjalo vacío.</small>
      </label>
      <button disabled={generando}>{generando ? "Generando..." : "Generar metadatos"}</button>
    </form>
  );
}
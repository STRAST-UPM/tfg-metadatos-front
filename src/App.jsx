import { useState } from "react";
import Bombilla from "./Bombilla.jsx";
import { generarMetadatos } from "./api.js";

export default function App() {
  const [resultado, setResultado] = useState(null);   // { nombre, texto }
  const [error, setError] = useState("");
  const [generando, setGenerando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();   // evita que la página se recargue
    const datos = new FormData(evento.currentTarget);
    setGenerando(true);
    setError("");
    setResultado(null);
    try {
      const metadatos = await generarMetadatos(datos);
      setResultado({
        nombre: datos.get("archivo").name.replace(/\.[^.]+$/, "") + ".jsonld",
        texto: JSON.stringify(metadatos, null, 2),
      });
    } catch (fallo) {
      setError(fallo.message);
    }
    setGenerando(false);
  }

  function descargar() {
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([resultado.texto], { type: "application/ld+json" }));
    enlace.download = resultado.nombre;
    enlace.click();
    URL.revokeObjectURL(enlace.href);
  }

  return (
    <main>
      <h1>Generador de metadatos DCAT-AP</h1>
      <Bombilla />

      {/* el "name" de cada campo es el nombre que espera la API */}
      <form onSubmit={enviar}>
        <label>
          Archivo del dataset
          <input type="file" name="archivo" required />
        </label>
        <label>
          URL pública del dataset
          <input type="url" name="url" placeholder="https://..." required />
        </label>
        <button disabled={generando}>{generando ? "Generando..." : "Generar metadatos"}</button>
      </form>

      {error && <p role="alert">{error}</p>}

      {resultado && (
        <section>
          <h2>{resultado.nombre}</h2>
          <button onClick={descargar}>Descargar</button>
          <pre>{resultado.texto}</pre>
        </section>
      )}
    </main>
  );
}
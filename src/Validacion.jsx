// QUÉ ES: el recuadro que dice si los metadatos siguen las normas de DCAT-AP.
// La comprobación la hace el back (validacion.py); aquí solo se muestra.

export default function Validacion({ datos }) {
  const { errores, avisos } = datos;

  return (
    <section>
      <h2>{errores.length === 0 ? "Sin errores en las normas obligatorias" : `Errores en las normas obligatorias: ${errores.length}`}</h2>
      {errores.length > 0 && <Lista frases={errores} />}

      <h3>Se podría completar ({avisos.length})</h3>
      <Lista frases={avisos} />

      <small>
        Se usan las normas oficiales de DCAT-AP 3.0.1 sobre campos obligatorios y recomendados.
        No se comprueba si los códigos existen en las listas de la Unión Europea.
      </small>
    </section>
  );
}

function Lista({ frases }) {
  return <ul>{frases.map(frase => <li key={frase}>{frase}</li>)}</ul>;
}
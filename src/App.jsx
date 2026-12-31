import { useState } from "react";
import Bombilla from "./Bombilla.jsx";
import Codigo from "./Codigo.jsx";

const PESTANAS = {
  codigo: "Código",
  ia: "IA",
  ambos: "Código + IA",
};

export default function App() {
  const [activa, setActiva] = useState("codigo");

  return (
    <main>
      <h1>Generador de metadatos DCAT-AP</h1>
      <Bombilla />

      <nav>
        {Object.entries(PESTANAS).map(([clave, nombre]) => (
          <button key={clave} aria-current={clave === activa ? "page" : undefined} onClick={() => setActiva(clave)}>
            {nombre}
          </button>
        ))}
      </nav>

      {/* esta pestaña solo se oculta, para no perder el resultado al cambiar */}
      <div hidden={activa !== "codigo"}><Codigo /></div>

      {activa === "ia" && (
        <section>
          <h2>Disponible más adelante</h2>
          <p>Aquí se generarán los metadatos solo con inteligencia artificial.</p>
        </section>
      )}
      {activa === "ambos" && (
        <section>
          <h2>Disponible más adelante</h2>
          <p>Aquí el código y la inteligencia artificial trabajarán juntos, y un informe comparará las tres opciones con la base.</p>
        </section>
      )}
    </main>
  );
}
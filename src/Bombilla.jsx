import { useEffect, useState } from "react";
import { backResponde } from "./api.js";

// amarilla si el back responde y gris si no; se comprueba cada 5 segundos
export default function Bombilla() {
  const [encendida, setEncendida] = useState(false);

  useEffect(() => {
    const comprobar = async () => setEncendida(await backResponde());
    comprobar();
    const reloj = setInterval(comprobar, 5000);
    return () => clearInterval(reloj);
  }, []);

  return (
    <p className="estado" title={encendida ? "Contenedor del back conectado" : "Contenedor del back desconectado: abre tfg.bat"}>
      <svg className={encendida ? "encendida" : ""} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 17c0-2.5-3-4-3-8a6.5 6.5 0 0 1 13 0c0 4-3 5.5-3 8zM9 19.5h6M10.5 22h3" />
      </svg>
      Back {encendida ? "encendido" : "apagado"}
    </p>
  );
}
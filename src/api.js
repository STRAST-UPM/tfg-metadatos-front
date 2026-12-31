// todas las llamadas al back están aquí
const API = "http://localhost:8000";

export async function backResponde() {
  try {
    const respuesta = await fetch(API + "/health", { signal: AbortSignal.timeout(3000) });
    return respuesta.ok;
  } catch {
    return false;
  }
}

export async function generarMetadatos(datos) {
  let respuesta;
  try {
    respuesta = await fetch(API + "/generar", { method: "POST", body: datos });
  } catch {
    throw new Error("El back no responde.");
  }
  const cuerpo = await respuesta.json().catch(() => ({}));
  // si algo ha ido mal, o la respuesta llega vacía, mostramos un aviso
  if (!respuesta.ok || !cuerpo?.formatos) {
    throw new Error(typeof cuerpo?.detail === "string" ? cuerpo.detail : "No se han podido generar los metadatos.");
  }
  return cuerpo;
}
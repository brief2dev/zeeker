/**
 * Convierte "YYYY-MM-DD" en una fecha local. `new Date("YYYY-MM-DD")`
 * la interpreta en UTC y en México mostraría el día anterior.
 */
function fechaLocal(iso: string): Date {
  const [anio, mes, dia] = iso.split("-").map(Number);
  return new Date(anio, mes - 1, dia);
}

export function formatearFecha(iso: string, mes: "short" | "long" = "short"): string {
  return fechaLocal(iso).toLocaleDateString("es-MX", { day: "numeric", month: mes });
}

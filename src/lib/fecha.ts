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

/** Días completos entre hoy (hora local) y la fecha; negativo si ya pasó. */
export function diasRestantes(iso: string, hoy: Date = new Date()): number {
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.round((fechaLocal(iso).getTime() - inicioHoy.getTime()) / 86_400_000);
}

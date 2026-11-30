type EstrellasProps = {
  rating: number;
  className?: string;
};

const ESTRELLA = "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";

function Fila({ className }: { className: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={ESTRELLA} />
        </svg>
      ))}
    </span>
  );
}

/** Cinco estrellas con relleno proporcional a la calificación (0–5). */
export default function Estrellas({ rating, className = "" }: EstrellasProps) {
  const pct = Math.max(0, Math.min(5, rating)) * 20;
  return (
    <span className={`relative inline-flex ${className}`} role="img" aria-label={`${rating.toFixed(1)} de 5 estrellas`}>
      <Fila className="text-border" />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${pct}%` }}>
        <Fila className="text-accent-dark" />
      </span>
    </span>
  );
}

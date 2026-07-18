import "./StatusBadge.css";

/**
 * Componente reutilizable que muestra el estado de un personaje
 * con un color diferente según el valor recibido por props.
 */
function StatusBadge({ status }) {
  const normalized = (status || "unknown").toLowerCase();

  const labels = {
    alive: "Vivo",
    dead: "Muerto",
    unknown: "Desconocido",
  };

  return (
    <span className={`status-badge status-badge--${normalized}`}>
      <span className="status-badge__dot" />
      {labels[normalized] || status}
    </span>
  );
}

export default StatusBadge;

import "./StatusStates.css";

/** Indicador de carga reutilizable */
export function Loader({ label = "Cargando..." }) {
  return (
    <div className="loader">
      <div className="loader__spinner" />
      <p>{label}</p>
    </div>
  );
}

/** Mensaje de error reutilizable, recibe el texto por props */
export function ErrorMessage({ message = "Algo salió mal." }) {
  return (
    <div className="error-message">
      <span>⚠️</span>
      <p>{message}</p>
    </div>
  );
}

/** Estado vacío reutilizable */
export function EmptyState({ message = "No se encontraron resultados." }) {
  return (
    <div className="empty-state">
      <span>🛸</span>
      <p>{message}</p>
    </div>
  );
}

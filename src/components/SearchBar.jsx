import "./SearchBar.css";

/**
 * Componente controlado y reutilizable.
 * No maneja su propio estado: recibe `nameValue`, `statusValue`
 * y las funciones `onNameChange` / `onStatusChange` por props.
 */
function SearchBar({ nameValue, statusValue, onNameChange, onStatusChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Buscar personaje por nombre..."
        value={nameValue}
        onChange={(e) => onNameChange(e.target.value)}
        className="search-bar__input"
      />
      <select
        value={statusValue}
        onChange={(e) => onStatusChange(e.target.value)}
        className="search-bar__select"
      >
        <option value="">Todos los estados</option>
        <option value="alive">Vivo</option>
        <option value="dead">Muerto</option>
        <option value="unknown">Desconocido</option>
      </select>
    </div>
  );
}

export default SearchBar;

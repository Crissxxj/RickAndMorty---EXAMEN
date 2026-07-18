import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import "./CharacterCard.css";

/**
 * Componente funcional reutilizable.
 * Recibe un objeto `character` por props y renderiza su información.
 */
function CharacterCard({ character }) {
  const { id, name, image, status, species, location } = character;

  return (
    <Link to={`/personaje/${id}`} className="character-card">
      <div className="character-card__image-wrapper">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="character-card__body">
        <h3>{name}</h3>
        <StatusBadge status={status} />
        <p className="character-card__species">{species}</p>
        <p className="character-card__location">📍 {location?.name || "Desconocido"}</p>
      </div>
    </Link>
  );
}

export default CharacterCard;

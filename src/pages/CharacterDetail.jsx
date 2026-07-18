import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { getCharacterById } from "../services/api";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorMessage } from "../components/StatusStates";
import "./CharacterDetail.css";

function CharacterDetail() {
  const { id } = useParams();

  const fetcher = useMemo(() => () => getCharacterById(id), [id]);
  const { data: character, loading, error } = useFetch(fetcher, [id]);

  if (loading) return <Loader label="Cargando personaje..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!character) return null;

  return (
    <section className="detail">
      <Link to="/explorar" className="detail__back">
        ← Volver al explorador
      </Link>

      <div className="detail__card">
        <img src={character.image} alt={character.name} />

        <div className="detail__info">
          <h1>{character.name}</h1>
          <StatusBadge status={character.status} />

          <dl className="detail__list">
            <div>
              <dt>Especie</dt>
              <dd>{character.species}</dd>
            </div>
            <div>
              <dt>Género</dt>
              <dd>{character.gender}</dd>
            </div>
            <div>
              <dt>Origen</dt>
              <dd>{character.origin?.name || "Desconocido"}</dd>
            </div>
            <div>
              <dt>Última ubicación</dt>
              <dd>{character.location?.name || "Desconocido"}</dd>
            </div>
            <div>
              <dt>Episodios</dt>
              <dd>{character.episode?.length || 0} apariciones</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default CharacterDetail;

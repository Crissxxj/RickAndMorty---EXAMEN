import { useState, useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { getCharacters } from "../services/api";
import CharacterCard from "../components/CharacterCard";
import SearchBar from "../components/SearchBar";
import { Loader, ErrorMessage, EmptyState } from "../components/StatusStates";
import "./Explorer.css";

function Explorer() {
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  // useMemo evita crear una nueva función en cada render,
  // lo que mantiene estables las dependencias del hook useFetch.
  const fetcher = useMemo(
    () => () => getCharacters({ page, name, status }),
    [page, name, status]
  );

  const { data, loading, error } = useFetch(fetcher, [page, name, status]);

  const handleNameChange = (value) => {
    setName(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  const characters = data?.results || [];
  const totalPages = data?.info?.pages || 0;

  return (
    <section className="explorer">
      <h1>Explorar personajes</h1>
      <p className="explorer__subtitle">
        Datos obtenidos dinámicamente desde la Rick and Morty API.
      </p>

      <SearchBar
        nameValue={name}
        statusValue={status}
        onNameChange={handleNameChange}
        onStatusChange={handleStatusChange}
      />

      {loading && <Loader label="Buscando personajes..." />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && characters.length === 0 && (
        <EmptyState message="No se encontraron personajes con esos filtros." />
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <div className="explorer__grid">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="explorer__pagination">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ← Anterior
              </button>
              <span>
                Página {page} de {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Siguiente →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Explorer;

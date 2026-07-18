const BASE_URL = "https://rickandmortyapi.com/api";

/**
 * Obtiene una lista paginada de personajes.
 * Permite filtrar por nombre y estado (alive, dead, unknown).
 */
export async function getCharacters({ page = 1, name = "", status = "" } = {}) {
  const params = new URLSearchParams({ page });
  if (name) params.append("name", name);
  if (status) params.append("status", status);

  const response = await fetch(`${BASE_URL}/character?${params.toString()}`);

  if (!response.ok) {
    if (response.status === 404) {
      return { results: [], info: { pages: 0, count: 0 } };
    }
    throw new Error(`Error al consultar la API: ${response.status}`);
  }

  return response.json();
}

/**
 * Obtiene el detalle de un personaje por su id.
 */
export async function getCharacterById(id) {
  const response = await fetch(`${BASE_URL}/character/${id}`);

  if (!response.ok) {
    throw new Error(`No se encontró el personaje con id ${id}`);
  }

  return response.json();
}

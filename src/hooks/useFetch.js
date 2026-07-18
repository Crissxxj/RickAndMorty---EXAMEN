import { useState, useEffect } from "react";

/**
 * Hook reutilizable que ejecuta una función asíncrona (fetcher)
 * cada vez que cambian sus dependencias, y expone data/loading/error.
 *
 * @param {Function} fetcher - función que retorna una promesa con los datos
 * @param {Array} deps - dependencias que disparan una nueva petición
 */
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        if (isActive) setData(result);
      })
      .catch((err) => {
        if (isActive) setError(err.message || "Ocurrió un error inesperado");
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}

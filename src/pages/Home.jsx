import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="home__hero">
        <h1>
          Explora el multiverso de <span>Rick &amp; Morty</span>
        </h1>
        <p>
          Una aplicación construida en React que consume la API pública de
          Rick and Morty para mostrar personajes de todas las dimensiones,
          con búsqueda, filtros y vistas de detalle.
        </p>
        <Link to="/explorar" className="home__cta">
          Empezar a explorar →
        </Link>
      </div>

      <div className="home__grid">
        <div className="home__feature">
          <span>🧪</span>
          <h3>Datos en vivo</h3>
          <p>Información obtenida en tiempo real desde una API externa.</p>
        </div>
        <div className="home__feature">
          <span>🔍</span>
          <h3>Búsqueda y filtros</h3>
          <p>Encuentra personajes por nombre y estado (vivo, muerto, etc).</p>
        </div>
        <div className="home__feature">
          <span>🪐</span>
          <h3>Vista de detalle</h3>
          <p>Consulta el origen, la ubicación y episodios de cada personaje.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;

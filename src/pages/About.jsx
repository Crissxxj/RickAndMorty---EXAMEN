import "./About.css";

function About() {
  return (
    <section className="about">
      <h1>Acerca del proyecto</h1>
      <p>
        Esta aplicación fue desarrollada como proyecto académico para
        demostrar el uso práctico de React en la construcción de interfaces
        modernas.
      </p>

      <h2>Tecnologías utilizadas</h2>
      <ul>
        <li>React (componentes funcionales + Hooks)</li>
        <li>React Router para la navegación entre páginas</li>
        <li>Fetch API para el consumo de datos externos</li>
        <li>CSS con variables para un diseño responsivo y consistente</li>
      </ul>

      <h2>Conceptos demostrados</h2>
      <ul>
        <li>Componentes funcionales reutilizables y comunicación vía props</li>
        <li>Hooks personalizados (useFetch) para lógica compartida</li>
        <li>Consumo de una API REST externa (Rick and Morty API)</li>
        <li>Manejo de estados de carga, error y datos vacíos</li>
        <li>Enrutamiento dinámico con parámetros de URL</li>
      </ul>
    </section>
  );
}

export default About;

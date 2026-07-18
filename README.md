# Rick & Morty Explorer

Aplicación web desarrollada en **React** que consume la [Rick and Morty API](https://rickandmortyapi.com) para explorar personajes, con navegación entre múltiples páginas, componentes reutilizables y diseño responsivo.

## 🚀 Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Luego abre la URL que muestra la terminal (normalmente `http://localhost:5173`).

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## 🗂️ Estructura del proyecto

```
src/
├── components/       # Componentes funcionales reutilizables
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── CharacterCard.jsx
│   ├── StatusBadge.jsx
│   ├── SearchBar.jsx
│   └── StatusStates.jsx   (Loader, ErrorMessage, EmptyState)
├── pages/             # Vistas / páginas de la aplicación
│   ├── Home.jsx
│   ├── Explorer.jsx
│   ├── CharacterDetail.jsx
│   ├── About.jsx
│   └── NotFound.jsx
├── hooks/
│   └── useFetch.js    # Hook personalizado para peticiones a la API
├── services/
│   └── api.js          # Funciones centralizadas de consumo de la API
├── App.jsx             # Definición de rutas (React Router)
├── main.jsx             # Punto de entrada
└── index.css            # Estilos globales y variables de tema
```

## ✅ Cobertura de la rúbrica

**Estructura de navegación**
- 5 rutas con React Router (`Home`, `Explorar`, `Detalle de personaje`, `Acerca de`, `404`).
- Navbar fija con enlaces activos (`NavLink`) y ruta dinámica `/personaje/:id`.

**Consumo de API externa y renderizado dinámico**
- `src/services/api.js` centraliza las llamadas `fetch` a la Rick and Morty API.
- `src/hooks/useFetch.js` es un hook personalizado que maneja `loading`, `error` y `data`.
- La página `Explorer` soporta búsqueda por nombre, filtro por estado y paginación, todo renderizado dinámicamente.

**Componentes funcionales, props y reutilización**
- Todos los componentes son funciones (sin clases).
- `CharacterCard`, `StatusBadge`, `SearchBar` reciben datos exclusivamente por **props**, sin estado propio innecesario.
- `Loader`, `ErrorMessage` y `EmptyState` se reutilizan en varias páginas.

**Diseño de interfaz y experiencia de usuario**
- Variables CSS (`--color-primary`, etc.) para consistencia visual en toda la app.
- Grid responsivo con `auto-fill` para las tarjetas de personajes.
- Media queries para adaptar Navbar, Home y la vista de detalle a pantallas pequeñas.
- Estados de carga, error y vacío para una UX clara.

**Organización del proyecto y buenas prácticas**
- Separación por responsabilidad: `components/`, `pages/`, `hooks/`, `services/`.
- Nombres descriptivos, comentarios JSDoc en funciones clave.
- Proyecto compilado sin errores (`npm run build` ✓).

## 🌐 API utilizada

[Rick and Morty API](https://rickandmortyapi.com/documentation) — API REST pública y gratuita, sin necesidad de autenticación.

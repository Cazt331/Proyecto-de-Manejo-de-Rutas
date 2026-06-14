import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ color: "#dc3545" }}>404 - Página No Encontrada</h1>
      <p>
        Lo sentimos, la sección que estás buscando no existe o ha sido movida.
      </p>
      <Link to="/" style={{ color: "#007bff" }}>
        Volver al Inicio
      </Link>
    </div>
  );
}
export default NotFound;

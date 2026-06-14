import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Plataforma de Gestión de Citas Médicas</h1>
      <p>
        Bienvenido al sistema de organización clínica. Aquí podrás coordinar
        horarios y revisar expedientes de manera eficiente.
      </p>
      <Link to="/citas">
        <button style={{ padding: "10px 20px", cursor: "pointer" }}>
          Ver Citas Programadas
        </button>
      </Link>
    </div>
  );
}

export default Home;

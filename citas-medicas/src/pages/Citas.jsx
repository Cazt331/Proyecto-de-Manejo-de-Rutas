import { Link } from "react-router-dom";

// Simulación de datos (en un entorno real provendría de una API o un contexto)
const misCitas = [
  {
    id: "101",
    paciente: "Carlos Gómez",
    especialidad: "Cardiología",
    hora: "09:00 AM",
  },
  {
    id: "102",
    paciente: "Ana Martínez",
    especialidad: "Pediatría",
    hora: "10:30 AM",
  },
  {
    id: "103",
    paciente: "Luis Rodríguez",
    especialidad: "Dermatología",
    hora: "12:00 PM",
  },
];

function Citas() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Citas Médicas</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {misCitas.map((cita) => (
          <li
            key={cita.id}
            style={{
              marginBottom: "15px",
              borderBottom: "1px solid #ccc",
              paddingBottom: "10px",
            }}
          >
            <strong>Paciente:</strong> {cita.paciente} <br />
            <strong>Horario:</strong> {cita.hora} <br />
            {/* Generamos la ruta dinámica usando templates de JS */}
            <Link
              to={`/cita/${cita.id}`}
              style={{ color: "#007bff", textDecoration: "none" }}
            >
              Ver detalles completos
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Citas;

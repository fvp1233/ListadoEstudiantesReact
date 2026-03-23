import { useState } from "react";
import "./App.css";
import InputText from "./components/InputText";
import Boton from "./components/Boton";

function App() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [edad, setEdad] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [estudiantes, setEstudiantes] = useState([]);

  const agregarEstudiante = () => {
    if (nombre.trim() !== "" && apellido.trim() !== "" && edad.trim() !== "" && especialidad.trim() !== "") 
      {
      const nuevoEstudiante = {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        edad: edad.trim(),
        especialidad: especialidad.trim(),
      };
    
      setEstudiantes([...estudiantes, nuevoEstudiante]);
      setNombre("");
      setApellido("");
      setEdad("");
      setEspecialidad("");
    } else {
      alert("Por favor complete todos los campos");
    }
  };

  const eliminarEstudiante = (indexAEliminar) => {
    const nuevosEstudiantes = estudiantes.filter((_, index) => index !== indexAEliminar);
    setEstudiantes(nuevosEstudiantes);
  };

  return (
    <>
      <h1>Listado de estudiantes</h1>
      
      {/* Formulario con los 4 campos */}
      <InputText
        id="nombre"
        label="Nombre"
        type="text"
        placeholder="Ingrese su nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      
      <InputText
        id="apellido"
        label="Apellido"
        type="text"
        placeholder="Ingrese apellido"
        value={apellido}
        onChange={(e) => setApellido(e.target.value)}
      />
      
      <InputText
        id="edad"
        label="Edad"
        type="number"
        placeholder="Ingrese edad"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
      />
      
      <InputText
        id="especialidad"
        label="Especialidad"
        type="text"
        placeholder="Ingrese especialidad"
        value={especialidad}
        onChange={(e) => setEspecialidad(e.target.value)}
      />
      
      <Boton label="Agregar estudiante" onClick={agregarEstudiante} />
      
      {/* Lista de estudiantes */}
      <ul>
        {estudiantes.map((estudiante, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {estudiante.nombre} {estudiante.apellido} - {estudiante.edad} años - {estudiante.especialidad}
            <button
              onClick={() => eliminarEstudiante(index)}
              style={{
                marginLeft: "10px",
                padding: "2px 8px",
                backgroundColor: "#ff4444",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
import { useState } from "react";

function RegistroUsuario({ onAgregar }) {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    edad: "",
  });

  function manejarCambio(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function manejarEnvio(e) {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.edad) {
      alert("Completa todos los campos.");
      return;
    }

    onAgregar(form);
    setForm({ nombre: "", email: "", edad: "" });
  }

  return (
    <div className="registro-box">
      <h2>Registro de Usuario</h2>
      <form onSubmit={manejarEnvio}>
        <div className="user-box">
          <input
            type="text"
            name="nombre"
            required
            value={form.nombre}
            onChange={manejarCambio}
          />
          <label>Nombre</label>
        </div>

        <div className="user-box">
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={manejarCambio}
          />
          <label>Email</label>
        </div>

        <div className="user-box">
          <input
            type="number"
            name="edad"
            required
            value={form.edad}
            onChange={manejarCambio}
          />
          <label>Edad</label>
        </div>

        <button type="submit" className="registro-button">
          Registrar
        </button>
      </form>
    </div>
  );
}

export default RegistroUsuario;

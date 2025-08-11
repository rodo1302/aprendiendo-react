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
    <form onSubmit={manejarEnvio}>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={manejarCambio}
      ></input>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={manejarCambio}
      ></input>
      <input
        type="number"
        name="edad"
        placeholder="Edad"
        value={form.edad}
        onChange={manejarCambio}
      ></input>
      <button type="submit">Registrar</button>
    </form>
  );
}

export default RegistroUsuario;

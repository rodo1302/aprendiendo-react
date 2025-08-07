import { useState } from "react";

function TarjetaUsuario() {
  const [form, setForm] = useState({ nombre: "", email: "" });

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        borderRadius: "10px",
      }}
    >
      <h2>Tarjeta Usuario</h2>
      <h3>
        Nombre:{" "}
        {form.nombre.charAt(0).toUpperCase() +
          form.nombre.slice(1).toLowerCase() || "Dinos tu nombre!!"}
      </h3>
      <h3>e-mail: {form.email || "Pasanos tu contacto"}</h3>
      <input
        type="text"
        value={form.nombre}
        placeholder="Escribe tu nombre..."
        onChange={(e) => setForm({ ...form, nombre: e.target.value })}
      ></input>
      <input
        type="email"
        value={form.email}
        placeholder="Escribe tu email..."
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      ></input>
    </div>
  );
}

export default TarjetaUsuario;

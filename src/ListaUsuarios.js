import React from "react";

function ListaUsuarios({ usuarios }) {
  return (
    <div>
      <h2>Usuarios Registrados</h2>
      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados aún.</p>
      ) : (
        <ul>
          {usuarios.map((usuario, index) => (
            <li key={index}>
              <strong>{usuario.nombre}</strong> - {usuario.email} (
              {usuario.edad})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaUsuarios;

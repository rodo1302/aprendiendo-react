import React from "react";

function ListaUsuarios({ usuarios }) {
  return (
    <div className="contenedor">
      <div className="lista-usuarios">
        <h2>Lista de Usuarios</h2>
        <ul>
          {usuarios.map((usuario, index) => (
            <li key={index}>
              <strong>{usuario.nombre}</strong> - {usuario.email} -{" "}
              {usuario.edad} años
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ListaUsuarios;

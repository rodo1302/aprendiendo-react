import { useState } from "react";

function Bienvenida() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <h2>Bienvenido, {nombre || "Invitado"}!</h2>
      {/* <p>
        Tu edad es: {edad}, eres de: {pais}
      </p> */}
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      ></input>
    </div>
  );
}

export default Bienvenida;

// import logo from "./logo.svg";
import "./App.css";
// import Bienvenida from "./Bienvenida";
// import TarjetaUsuario from "./TarjetaUsuario";
// import Contador from "./Contador";

// function App() {
//   // const persona = {
//   //   nombre: "Rodolfo",
//   //   edad: 37,
//   //   pais: "Argentina",
//   // };
//   // const list = ["Rodolfo", 37, "Argentina"];

//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>Aprendiendo React con ChatGPT</p>
//         <Bienvenida
//         // nombre={persona.nombre}
//         // edad={persona.edad}
//         // pais={persona.pais}
//         />
//         <TarjetaUsuario
//         // nombre={list[0]}
//         // edad={list[1]}
//         // pais={list[2]}
//         // profesion="Aprendiz"
//         />
//         <TarjetaUsuario
//         // nombre="Laura"
//         // edad={29}
//         // pais="México"
//         // profesion="Diseñadora"
//         />
//         <h1>Ejemplo con useState</h1>
//         <Contador />
//       </header>
//     </div>
//   );
// }
import "./RegistroUsuario.css";
import { useState } from "react";
import RegistroUsuario from "./RegistroUsuario";
import ListaUsuarios from "./ListaUsuarios";
import Temporizador from "./Temporizador";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  function agregarUsuario(nuevoUsuario) {
    setUsuarios([...usuarios, nuevoUsuario]);
  }

  return (
    <div className="App">
      <RegistroUsuario onAgregar={agregarUsuario} />
      <ListaUsuarios usuarios={usuarios} />
      <Temporizador />
    </div>
  );
}

export default App;

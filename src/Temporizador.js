import React, { useState, useEffect } from "react";

function Temporizador() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(true); // Controla si el temporizador está activo o pausado

  useEffect(() => {
    if (!activo) return; // Si no está activo, no creamos el intervalo

    const intervalo = setInterval(() => {
      setSegundos((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalo); // Limpia el intervalo al desmontar o al cambiar 'activo'
  }, [activo]); // El efecto se ejecuta cuando cambia 'activo'

  // Función para pausar o continuar el temporizador
  function toggleTemporizador() {
    setActivo(!activo);
  }

  // Función para reiniciar a cero y pausar
  function reiniciar() {
    setActivo(false);
    setSegundos(0);
  }

  return (
    <div className="temporizador">
      <h2>Segundos: {segundos}</h2>
      <button onClick={toggleTemporizador}>
        {activo ? "Pausar" : "Continuar"}
      </button>
      <button onClick={reiniciar} style={{ marginLeft: "10px" }}>
        Reiniciar
      </button>
    </div>
  );
}

export default Temporizador;

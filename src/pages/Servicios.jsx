
import React from "react";

export default function Servicios() {
  const habitaciones = [
    {
      id: 1,
      nombre: "Habitación Simple",
      descripcion: "Ideal para una persona, incluye desayuno.",
      precio: "$15.000 / noche",
      imagen: process.env.PUBLIC_URL + "/simple.png",
    },
    {
      id: 2,
      nombre: "Habitación Doble",
      descripcion: "Cómoda para dos personas, con vista a la ciudad.",
      precio: "$25.000 / noche",
      imagen: process.env.PUBLIC_URL + "/doble.png",
    },
    {
      id: 3,
      nombre: "Suite",
      descripcion: "Suite de lujo con balcón privado y jacuzzi.",
      precio: "$40.000 / noche",
      imagen: process.env.PUBLIC_URL + "/suite.png",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Servicios</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {habitaciones.map((hab) => (
          <div
            key={hab.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={hab.imagen}
              alt={hab.nombre}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{hab.nombre}</h3>
            <p>{hab.descripcion}</p>
            <p>
              <strong>{hab.precio}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

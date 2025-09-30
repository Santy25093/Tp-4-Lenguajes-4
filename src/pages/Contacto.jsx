
import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function Contacto() {
  const form = useRef();
  const [estado, setEstado] = useState("");

  const enviarCorreo = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ec18e9l",
        "template_wtvbgq9",
        form.current,
        "n_hHkJpPZF29RbaxB" 
      )
      .then(
        (result) => {
          console.log(result.text);
          setEstado("✅ Correo enviado con éxito!");
        },
        (error) => {
          console.log(error.text);
          setEstado("❌ Error al enviar el correo.");
        }
      );
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {}
      <form
        ref={form}
        onSubmit={enviarCorreo}
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h2>Contacto</h2>
        <label>Nombre:</label>
        <input type="text" name="from_name" required />

        <label>Correo:</label>
        <input type="email" name="from_email" required />

        <label>Mensaje:</label>
        <textarea name="message" required />

        <button type="submit">Enviar</button>
        <p>{estado}</p>
      </form>

      {}
      <div style={{ flex: 1 }}>
        <h2>Ubicación</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.929518922174!2d-65.410123!3d-24.789091!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc37da40b1d81%3A0xd75e2a65005d2f41!2sPlaza%209%20de%20Julio!5e0!3m2!1ses!2sar!4v1695081200000!5m2!1ses!2sar"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de Salta"
        ></iframe>
      </div>
    </div>
  );
}


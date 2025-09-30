
import React, { useState } from "react";

const FileUploader = () => {
  const [preview, setPreview] = useState(null);
  const [size, setSize] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => setPreview(event.target.result);
      reader.readAsDataURL(file);

      const sizeKB = file.size / 1024;
      const sizeMB = sizeKB / 1024;
      if (sizeMB >= 1) {
        setSize(`${sizeMB.toFixed(2)} MB`);
      } else {
        setSize(`${sizeKB.toFixed(2)} KB`);
      }
    } else {
      alert("El archivo seleccionado no es una imagen.");
      setPreview(null);
      setSize("");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Subir y mostrar una imagen</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {preview && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={preview}
            alt="Vista previa"
            style={{ maxWidth: "400px", borderRadius: "10px" }}
          />
          <p><strong>Peso del archivo:</strong> {size}</p>
        </div>
      )}
    </div>
  );
};

export default FileUploader;


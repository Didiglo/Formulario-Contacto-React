import { useState } from "react";
import "./FormularioContacto.css";

function FormularioContacto() {
  const [comentario, setComentario] = useState("");
  const [pais, setPais] = useState("");
  const [nivel, setNivel] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <form className="tarjeta" onSubmit={handleSubmit}>
      <h1>Formulario de contacto</h1>

      <div className="campo">
        <label htmlFor="comentario">Comentario</label>
        <textarea
          id="comentario"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          rows={4}
        />
      </div>

      <div className="campo">
        <label htmlFor="pais">País</label>
        <select id="pais" value={pais} onChange={(e) => setPais(e.target.value)}>
          <option value="">Selecciona un país</option>
          <option value="RD">República Dominicana</option>
          <option value="US">Estados Unidos</option>
          <option value="MX">México</option>
        </select>
      </div>

      <div className="campo">
        <label>Nivel de experiencia</label>
        <div className="grupo-radio">
          {["Principiante", "Intermedio", "Avanzado"].map((opcion) => (
            <label key={opcion} className="opcion-radio">
              <input
                type="radio"
                name="nivel"
                value={opcion}
                checked={nivel === opcion}
                onChange={(e) => setNivel(e.target.value)}
              />
              {opcion}
            </label>
          ))}
        </div>
      </div>

      <button type="submit">Enviar</button>

      {enviado && (
        <div className="resumen">
          <p><strong>Comentario:</strong> {comentario}</p>
          <p><strong>País:</strong> {pais}</p>
          <p><strong>Nivel:</strong> {nivel}</p>
        </div>
      )}
    </form>
  );
}

export default FormularioContacto;
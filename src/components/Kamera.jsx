import { useState } from "react";
import "./Kamera.css";

// Oppgave 1: Ta bilde knappen
// Levering 2: bildet vises etter at det er tatt

export default function Kamera() {
  const [bilde, setBilde] = useState(null);

  function handleBilde(e) {
    const fil = e.target.files?.[0];
    if (fil) setBilde(URL.createObjectURL(fil));
  }
  return (
    <div className="kamera">
      {bilde && (
        <img src={bilde} alt="Bildet av ovnen" className="kamera-bilde" />
      )}

      <label htmlFor="kamera-input" className="kamera-knapp">
        Ta bilde
      </label>

      <input
        id="kamera-input"
        type="file"
        accept="image/*"
        capture="environment"
        className="kamera-input"
        onChange={handleBilde}
      />
    </div>
  );
}

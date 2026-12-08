import { useState } from "react";
import "./Kamera.css";

// Levering 1: Ta bilde knappen
// Levering 2: bildet vises etter at det er tatt
// Tirsdag: omBilde(fil) gir bildet videre til skjerm

export default function Kamera({ onBilde }) {
  const [bilde, setBilde] = useState(null);

  function handleBilde(e) {
    const fil = e.target.files?.[0];
    e.target.value = "";
    if (!fil) return;

    if (onBilde) {
      onBilde(fil);
    } else {
      setBilde(URL.createObjectURL(fil));
    }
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

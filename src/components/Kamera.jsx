import { useRef } from "react";
import "./kamera.css";

// Oppgave 1: Ta bilde knappen

export default function Kamera() {
  const filInput = useRef(null);

  return (
    <div className="kamera">
      <label htmlFor="kamera-input" className="kamera-knapp">
        Ta bilde
      </label>

      <input
        id="kamera-input"
        ref={filInput}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
      />
    </div>
  );
}

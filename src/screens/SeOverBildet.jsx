// Figma: «2 Leietakeren ser bildet før det sendes»

import Skjerm from "../components/Skjerm";
import { useSak } from "../state/sak";
import "../components/knapp.css";
import "../components/knappbla.css";
import "./SeOverBildet.css";

export default function SeOverBildet({ gaTil }) {
  const { bilde, sendBilde } = useSak();

  function handleSend() {
    sendBilde();
    gaTil("bildetErSent");
  }

  return (
    <Skjerm
      topplinje={{
        navn: "Alex Berg",
        rolle: "leietaker",
        tilbakeTekst: "Kamera",
      }}
      tittel="Se over bildet"
      undertekst="Ikke sendt ennå, tatt 01.08.2025 kl. 14.32"
      knapper={
        <>
          <button type="button" className="knappbla" onClick={handleSend}>
            Bekreft og send til utleier
          </button>
          <button
            type="button"
            className="knapp"
            onClick={() => gaTil("taBilde")}
          >
            Ta nytt bilde
          </button>
        </>
      }
    >
      {bilde ? (
        <img src={bilde} alt="Bilde av ovnen" className="seover-bilde" />
      ) : (
        <div className="seover-tom">Ingen bilde ennå</div>
      )}

      <p className="seover-tekst">
        Når du sender, bekrefter du at bildet viser ovnen slik den er nå. Navn
        og tidspunkt følger med. Kari kan så bekrefte det eller be om et nytt.
        Du kan ikke endre bildet etterpå.
      </p>
    </Skjerm>
  );
}

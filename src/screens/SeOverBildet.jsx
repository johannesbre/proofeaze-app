// Figma: «2 Leietakeren ser bildet før det sendes»
import Skjerm from "../components/Skjerm";
import Knappbla from "../components/knappbla";
import Knapp from "../components/knapp";
import { useSak } from "../state/sak";
import { skrivTid } from "../state/tid";
import "./SeOverBildet.css";

export default function SeOverBildet({ gaTil, gaTilbake }) {
  const { bilde, tid, sendBilde } = useSak();

  function handleSendt() {
    sendBilde();
    gaTil("bildetErSendt");
  }

  return (
    <Skjerm
      topplinje={{
        navn: "Alex Berg",
        rolle: "leietaker",
        tilbakeTekst: "Kamera",
        onTilbake: gaTilbake,
      }}
      tittel="Se over bildet"
      undertekst={tid ? `Ikke sendt ennå, tatt ${skrivTid(tid)}` : "Ikke sendt ennå"}
      knapper={
        <>
          <Knappbla onClick={handleSendt}>Bekreft og send til utleier</Knappbla>
          <Knapp onClick={() => gaTil("taBilde")}>Ta nytt bilde</Knapp>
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

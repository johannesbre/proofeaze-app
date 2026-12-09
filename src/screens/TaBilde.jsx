import Skjerm from "../components/Skjerm";
import Kamera from "../components/Kamera";
import { useSak } from "../state/sak";
import "./TaBilde.css";

export default function TaBilde({ gaTil, gaTilbake }) {
  const { taBilde, status } = useSak();

  const nyttBilde = status === "nyttBilde";

  //Bildet blir ført over til Se over bildet skjermen
  function handleBilde(fil) {
    taBilde(fil);
    gaTil("seOverBildet");
  }

  return (
    <Skjerm
      topplinje={{
        navn: "Alex Berg",
        rolle: "leietaker",
        tilbakeTekst: "Saken",
        onTilbake: gaTilbake,
      }}
      tittel={nyttBilde ? "Ta nytt bilde av ovnen" : "Ta bilde av ovnen"}
      undertekst="Innflytting 01.08.2025"
      knapper={<Kamera onBilde={handleBilde} />}
    >
      <div className="bildeplass">
        <p className="bildeplass-hjelp">
          {nyttBilde
            ? "Slå av blitsen og få med hele døra"
            : "Få med hele ovnsdøra i bildet"}
        </p>
        <div className="bildeplass-flate" />
      </div>
      <p className="tabilde-tekst">
        Bildet blir lagret med navnet ditt og tidspunktet. Utleieren din, Kari
        Nilsen, får det og kan bekrefte det.
      </p>
    </Skjerm>
  );
}

// Figma: «8 Leietakeren ser at utleieren vil ha nytt bilde»
import Skjerm from "../components/Skjerm";
import BeskjedKort from "../components/BeskjedKort";
import StatusKort from "../components/StatusKort";
import Knappbla from "../components/knappbla";
import { useSak } from "../state/sak";
import { skrivTid } from "../state/tid";
import "./KariVilHaNyttBilde.css";

import eksempelOvn from "../assets/eksempel-ovn.png";

export default function KariVilHaNyttBilde({ gaTil, gaTilbake }) {
  const { beskjed, svarTid, forrige } = useSak();

  return (
    <Skjerm
      topplinje={{
        navn: "Alex Berg",
        rolle: "leietaker",
        tilbakeTekst: "Saken",
        onTilbake: gaTilbake,
      }}
      tittel="Kari vil ha et nytt bilde"
      undertekst={svarTid ? `Beskjed ${skrivTid(svarTid)}` : "Beskjed"}
      knapper={
        <Knappbla onClick={() => gaTil("taBilde")}>Ta nytt bilde</Knappbla>
      }
    >
      <BeskjedKort
        overskrift="Beskjed fra Kari Nilsen (utleier)"
        tekst={beskjed}
      />

      <div className="nytt-bilder">
        <figure className="nytt-bilde">
          {forrige?.bilde ? (
            <img src={forrige.bilde} alt="Ditt forrige bilde" />
          ) : (
            <div className="nytt-bilde-tom" />
          )}
          <figcaption>Ditt forrige bilde, ikke bekreftet</figcaption>
        </figure>

        <figure className="nytt-bilde">
          <img
            src={eksempelOvn}
            alt="Eksempel: hele ovnsdøra, uten blits"
            className="nytt-bilde-eksempel"
          />
          <figcaption>Slik bør det se ut: hele døra, uten blits</figcaption>
        </figure>
      </div>
      <StatusKort status="nyttBilde" dato={skrivTid(forrige?.tid)} />
    </Skjerm>
  );
}

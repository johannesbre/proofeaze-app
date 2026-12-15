import { useState } from "react";
import Skjerm from "../components/Skjerm";
import Knappbla from "../components/knappbla";
import useBekreftetSak from "../state/useBekreftetSak";
import ovnUtflytting from "../assets/ovn-utflytting.jpg";
import "./Sammenligningen.css";

export default function Sammenligningen({ gaTil, gaTilbake }) {
  const { bilde } = useBekreftetSak();
  const [deling, setDeling] = useState(50);

  return (
    <Skjerm
      topplinje={{
        tilbakeTekst: "Velg et annet bilde",
        navn: "Alex Berg",
        rolle: "leietaker",
        onTilbake: gaTilbake,
      }}
      tittel="Sammenlign ovnsdøra"
      knapper={
        <Knappbla onClick={() => gaTil("rapportutkastet")}>
          Legg begge bildene i rapporten
        </Knappbla>
      }
    >
      <div className="sml-overskrifter">
        <p className="sml-overskrift">Innflytting</p>
        <p className="sml-overskrift">Utflytting</p>
      </div>

      <div className="sml-glider">
        <img
          src={ovnUtflytting}
          alt="Ovnen ved utflytting"
          className="sml-bilde sml-bilde-utflytting"
        />
        {bilde && (
          <img
            src={bilde}
            alt="Ovnen ved innflytting"
            className="sml-bilde sml-bilde-innflytting"
            style={{ clipPath: `inset(0 ${100 - deling}% 0 0)` }}
          />
        )}
        <div className="sml-strek" style={{ left: `${deling}%` }}>
          <span className="sml-hank">‹ ›</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={deling}
          onChange={(e) => setDeling(Number(e.target.value))}
          className="sml-range"
          aria-label="Dra for å sammenligne"
        />
      </div>
      <p className="sml-hint">Dra for å sammenligne</p>

      <p className="sml-nær-tittel">Se samme hjørne i nærbildene</p>
      <div className="sml-nærbilder">
        <figure className="sml-nær">
          <figcaption className="sml-nær-tekst">Ved innflytting</figcaption>
          <div className="sml-nær-ramme">
            {bilde && (
              <img src={bilde} alt="Nærbilde av hjørnet ved innflytting" />
            )}
          </div>
        </figure>
        <figure className="sml-nær">
          <figcaption className="sml-nær-tekst">Ved utflytting</figcaption>
          <div className="sml-nær-ramme sml-nær-utflytting">
            <img src={ovnUtflytting} alt="Nærbilde av hjørnet ved utflytting" />
          </div>
        </figure>
      </div>
    </Skjerm>
  );
}

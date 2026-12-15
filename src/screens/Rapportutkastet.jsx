// Figma: «5a Rapportutkastet (tom kommentar)» og «5f Rapportutkastet (utfylt)»
// Skjermen tar imot:
//   gaTilbake – funksjon fra App som går til forrige skjerm (Ovnen ved innflytting)
import { useState } from "react";
import Skjerm from "../components/Skjerm";
import Knappbla from "../components/knappbla";
import useBekreftetSak from "../state/useBekreftetSak";
import ovnUtflytting from "../assets/ovn-utflytting.jpg";
import "./Rapportutkastet.css";

const svarskjema =
  "https://docs.google.com/forms/d/e/1FAIpQLSfhYDise_i8UhM13GGYTp_dt4DEVrk5zSI8refvlxhKorv7_w/viewform?usp=dialog";

export default function Rapportutkastet({ gaTilbake }) {
  const { bilde } = useBekreftetSak();
  const [kommentar, setKommentar] = useState("");
  const harKommentar = kommentar.trim() !== "";

  return (
    <Skjerm
      topplinje={{
        tilbakeTekst: "Sammenlign ovnsdøra",
        navn: "Alex Berg",
        rolle: "leietaker",
        onTilbake: gaTilbake,
      }}
      tittel="Utkast til skaderapport"
      knapper={
        <>
          <p className="rapport-hint">
            {harKommentar
              ? "Utleier får de to bildene og kommentaren din."
              : "Skriv hva du ser først."}
          </p>
          <Knappbla
            href={harKommentar ? svarskjema : undefined}
            target="_blank"
            disabled={!harKommentar}
          >
            Se gjennom rapporten
          </Knappbla>
        </>
      }
    >
      <section className="rapport-del">
        <p className="rapport-etikett">Det bildene viser</p>
        <div className="rapport-kort rapport-bilder">
          <figure className="rapport-figur">
            <figcaption className="rapport-bildetittel">Innflytting</figcaption>
            {bilde && (
              <img
                src={bilde}
                alt="Ovnen ved innflytting"
                className="rapport-bilde"
              />
            )}
          </figure>
          <figure className="rapport-figur">
            <figcaption className="rapport-bildetittel">Utflytting</figcaption>
            <img
              src={ovnUtflytting}
              alt="Ovnen ved utflytting"
              className="rapport-bilde rapport-bilde-utflytting"
            />
          </figure>
        </div>
      </section>

      <section className="rapport-del">
        <p className="rapport-etikett">Det du ser</p>
        <div className="rapport-kort">
          <label htmlFor="rapport-kommentar" className="rapport-sporsmal">
            Hva ser du når du sammenligner?
          </label>
          <textarea
            id="rapport-kommentar"
            className="rapport-kommentar"
            placeholder="Skriv det du ser …"
            rows={4}
            value={kommentar}
            onChange={(e) => setKommentar(e.target.value)}
          />
        </div>
      </section>
    </Skjerm>
  );
}

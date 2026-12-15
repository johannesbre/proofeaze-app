// Figma: «5a Rapportutkastet (tom kommentar)» og «5f Rapportutkastet (utfylt)»
// Skjermen tar imot:
//   gaTilbake – funksjon fra App som går til forrige skjerm (Sammenlign ovnsdøra)
import { useState } from "react";
import Skjerm from "../components/Skjerm";
import Knappbla from "../components/knappbla";
import useBekreftetSak from "../state/useBekreftetSak";
import ovnUtflytting from "../assets/ovn-utflytting.jpg";
import "./Rapportutkastet.css";

const svarskjema =
  "https://docs.google.com/forms/d/e/1FAIpQLSfhYDise_i8UhM13GGYTp_dt4DEVrk5zSI8refvlxhKorv7_w/viewform?usp=dialog";

// Utflyttingsbildet er en tegning fra Figma, så datoen står fast.
const utflyttingDato = "23.11.2026";

function Person() {
  return (
    <svg className="rapport-ikon" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="5" r="3" />
      <path d="M2 15c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5z" />
    </svg>
  );
}

function Hake() {
  return (
    <svg className="rapport-hake" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" />
      <path d="M5.5 10.5l3 3 6-6.5" />
    </svg>
  );
}

export default function Rapportutkastet({ gaTilbake }) {
  const { bilde, tid, svarTid, status } = useBekreftetSak();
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
            <p className="rapport-dato">{tid}</p>
            <p className="rapport-tatt-av">
              <Person />
              Tatt av Alex Berg (leietaker)
            </p>
          </figure>
          <figure className="rapport-figur">
            <figcaption className="rapport-bildetittel">Utflytting</figcaption>
            <img
              src={ovnUtflytting}
              alt="Ovnen ved utflytting"
              className="rapport-bilde rapport-bilde-utflytting"
            />
            <p className="rapport-dato">{utflyttingDato}</p>
            <p className="rapport-tatt-av">
              <Person />
              Tatt av Kari Nilsen (utleier)
            </p>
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

      {status === "bekreftet" && (
        <section className="rapport-del">
          <div className="rapport-kort rapport-bekreftet">
            <span>Innflyttingsbildet</span>
            <span className="rapport-bekreftet-hoyre">
              <span className="rapport-bekreftet-merke">
                <Hake />
                Bekreftet av begge
              </span>
              <span className="rapport-bekreftet-dato">{svarTid}</span>
            </span>
          </div>
        </section>
      )}
    </Skjerm>
  );
}

import Bekreftelser from "../components/Bekreftelser";
import Knappbla from "../components/knappbla";
import Knapp from "../components/knapp";
import Skjerm from "../components/Skjerm";
import StatusKort from "../components/StatusKort";
import useBekreftetSak from "../state/useBekreftetSak";
import "./BekreftetSak.css";

const svarskjema =
  "https://docs.google.com/forms/d/e/1FAIpQLSfhYDise_i8UhM13GGYTp_dt4DEVrk5zSI8refvlxhKorv7_w/viewform?usp=dialog";

export default function OvnenVedInnflytting({ gaTil, gaTilbake }) {
  const { bilde, tid, svarTid, status } = useBekreftetSak();

  return (
    <Skjerm
      topplinje={{
        tilbakeTekst: "Saken",
        navn: "Alex Berg",
        rolle: "leietaker",
        onTilbake: gaTilbake,
      }}
      tittel="Ovnen ved innflytting"
      undertekst="Saken din med Kari Nilsen (utleier)"
      knapper={
        <>
          <Knapp onClick={() => gaTil("sammenligningen")}>
            Sammenlign med utflytting
          </Knapp>
          <Knappbla href={svarskjema} target="_blank">
            Ferdig
          </Knappbla>
        </>
      }
    >
      <div className="bekreftet-sak">
        {bilde && <img src={bilde} alt="Ovnen ved innflytting" />}
        {(status === "bekreftet" || status === "venter") && (
          <StatusKort status={status} dato={tid} />
        )}
        {status === "bekreftet" && (
          <>
            <p className="bekreftet-forklaring">
              Du og Kari har bekreftet at bildet viser ovnen slik den var ved
              innflytting.
            </p>
            <Bekreftelser tid={tid} svarTid={svarTid} />
          </>
        )}
        <p className="bekreftet-referanse">Referanse PE-2025-0142</p>
      </div>
    </Skjerm>
  );
}

import Topplinje from "./Topplinje";
import "./Skjerm.css";

export default function Skjerm({ tittel, undertekst, children, knapper, topplinje }) {
  return (
    <section className="skjerm">
      <Topplinje {...topplinje} />

      <div className="skjerm-topp">
        <h1>{tittel}</h1>
        {undertekst && <p>{undertekst}</p>}
      </div>

      <div className="skjerm-innhold">{children}</div>

      {knapper && <div className="skjerm-knapper">{knapper}</div>}
    </section>
  );
}
import "./Topplinje.css";

export default function Topplinje({
  navn = "Alex Berg",
  rolle = "leietaker",
  tilbakeTekst = "Saken",
  onTilbake,
}) {
  return (
    <header className="topplinje">
      {onTilbake ? (
        <button type="button" className="topplinje-tilbake" onClick={onTilbake}>
          <svg aria-hidden="true" width="14" height="22" viewBox="0 0 14 22" fill="none">
            <path d="M10.5 2.5 2.5 11l8 8.5" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {tilbakeTekst}
        </button>
      ) : (
        <span className="topplinje-sted">{tilbakeTekst}</span>
      )}

      <span className="topplinje-rolle">
        <span className="topplinje-prikk" aria-hidden="true" />
        {navn} ({rolle})
      </span>
    </header>
  );
}

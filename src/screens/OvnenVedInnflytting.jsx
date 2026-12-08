import Bekreftelser from '../components/Bekreftelser'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
import useBekreftetSak from '../state/useBekreftetSak'
import '../components/knappbla.css'
import './BekreftetSak.css'

export default function OvnenVedInnflytting() {
  const { bilde, tid, svarTid, status } = useBekreftetSak()

  return (
    <Skjerm
      topplinje={{ tilbakeTekst: 'Saken', navn: 'Alex Berg', rolle: 'leietaker' }}
      tittel="Ovnen ved innflytting"
      undertekst="Saken din med Kari Nilsen (utleier)"
      knapper={<button type="button" className="knappbla">Ferdig</button>}
    >
      <div className="bekreftet-sak">
        {bilde && <img src={bilde} alt="Ovnen ved innflytting" />}
        {(status === 'bekreftet' || status === 'venter') && <StatusKort status={status} dato={tid} />}
        {status === 'bekreftet' && (
          <>
            <p className="bekreftet-forklaring">
              Du og Kari har bekreftet at bildet viser ovnen slik den var ved innflytting.
            </p>
            <Bekreftelser tid={tid} svarTid={svarTid} />
          </>
        )}
        <p className="bekreftet-referanse">Referanse PE-2025-0142</p>
      </div>
    </Skjerm>
  )
}

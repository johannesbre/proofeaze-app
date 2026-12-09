import Bekreftelser from '../components/Bekreftelser'
import Knappbla from '../components/knappbla'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
import useBekreftetSak from '../state/useBekreftetSak'
import './BekreftetSak.css'

export default function BildetErBekreftet({ gaTil, gaTilbake }) {
  const { bilde, tid, svarTid, status } = useBekreftetSak()

  return (
    <Skjerm
      topplinje={{ tilbakeTekst: 'Saker', navn: 'Kari Nilsen', rolle: 'utleier', onTilbake: gaTilbake }}
      tittel="Bildet er bekreftet"
      undertekst={svarTid && `Av deg ${svarTid}`}
      knapper={
        <Knappbla onClick={() => gaTil('ovnenVedInnflytting')}>
          Gå videre som Alex (leietaker)
        </Knappbla>
      }
    >
      <div className="bekreftet-sak">
        {bilde && <img src={bilde} alt="Ovnen ved innflytting" />}
        {(status === 'bekreftet' || status === 'venter') && <StatusKort status={status} dato={tid} />}
        {status === 'bekreftet' && (
          <>
            <Bekreftelser tid={tid} svarTid={svarTid} />
            <p className="bekreftet-forklaring">
              Dere er enige om at bildet viser ovnen slik den var ved innflytting. Alex har fått beskjed, og bildet ligger i saken.
            </p>
          </>
        )}
      </div>
    </Skjerm>
  )
}

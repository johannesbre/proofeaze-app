import ovnEksempel from '../assets/ovn-ved-innflytting.png'
import { useSak } from '../state/sak'
import { skrivTid } from '../state/tid'
import '../styles/BildetErSendt.css'

// Figma: «3 Bildet er sendt til utleieren»
export default function BildetErSendt({ gaTil }) {
  const sak = useSak()
  const tidspunkt = skrivTid(sak.tid)
  const undertekst = tidspunkt
    ? `Til Kari Nilsen (utleier), ${tidspunkt}`
    : 'Til Kari Nilsen (utleier)'

  return (
    <main className="sendt-skjerm">
      <header className="sendt-topplinje">
        <button type="button" onClick={() => gaTil('taBilde')}>
          <span aria-hidden="true">❮</span> Saken
        </button>
        <span className="sendt-rolle">Alex Berg (leietaker)</span>
      </header>

      <h1>Bildet er sendt</h1>
      <p className="sendt-undertittel">{undertekst}</p>

      <div className="sendt-bilde">
        <img
          src={sak.bilde || ovnEksempel}
          alt={sak.bilde ? 'Bildet av ovnen som er sendt til Kari' : 'Eksempelbilde av ovnen'}
        />
      </div>

      <div className="sendt-statuskort">
        <div className="sendt-statusrad">
          <div>
            {tidspunkt && <strong>{tidspunkt}</strong>}
            <p>Tatt av Alex Berg (leietaker)</p>
          </div>
          <div className="sendt-statusmerke">
            <span className="sendt-statusikon" aria-hidden="true">?</span>
            Venter på utleier
          </div>
        </div>

        <div className="sendt-fremdrift" aria-hidden="true">
          <div className="sendt-fremdrift-fyll" />
        </div>
        <p className="sendt-statusinfo">1 av 2 har bekreftet. Venter på Kari.</p>
      </div>

      <p className="sendt-beskjed">
        Du får beskjed når Kari har svart. Til da står bildet som «Venter på utleier».
      </p>

      <button
        type="button"
        className="sendt-videreknapp"
        onClick={() => gaTil('innflyttingsbilde')}
      >
        Gå videre som Kari (utleier)
      </button>
    </main>
  )
}

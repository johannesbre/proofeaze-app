import { useState } from 'react'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
import Tekstfelt from '../components/Tekstfelt'
import { useSak } from '../state/sak'
import '../components/Kamera.css'
import '../components/knappbla.css'
import '../components/knapp.css'

// Figma: «4 Utleieren ser bildet og har to valg»
export default function Innflyttingsbilde({ gaTil }) {
  const { bilde, tid, status, bekreft, beOmNytt } = useSak()
  const [visTekstfelt, setVisTekstfelt] = useState(false)

  let undertekst = 'Fra Alex Berg (leietaker)'
  if (tid) {
    const dato = tid.toLocaleDateString('nb-NO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
    const klokke = tid.toLocaleTimeString('nb-NO', {
      hour: '2-digit',
      minute: '2-digit',
    }).replace(':', '.')
    undertekst += ', ' + dato + ' kl. ' + klokke
  }
  function bekreftBilde() {
    bekreft()
    gaTil('bildetErBekreftet')
  }

  function beOmNyttBilde(tekst) {
    beOmNytt(tekst)
    gaTil('bedtOmNyttBilde')
  }

  return (
    <Skjerm
      topplinje={{
        navn: 'Kari Nilsen',
        rolle: 'utleier',
        tilbakeTekst: 'Saker',
      }}
      tittel="Innflyttingsbilde"
      undertekst={undertekst}
      knapper={
      <>
           <div style={{ display: 'grid', gap: 4 }}>
            <h2 style={{ margin: 0, font: '600 15px/20px var(--skrift)' }}>
              Viser bildet ovnen slik den var ved innflytting?
            </h2>
            <p style={{ margin: 0, font: 'var(--tekst-liten)', color: 'var(--tekst-dempet)' }}>
              Når du bekrefter, sier du ja til at bildet viser ovnen slik den var ved innflytting.
              Hvem som har ansvar for en skade, kan dere avklare senere.
            </p>
          </div>

          <button type="button" className="knappbla" onClick={bekreftBilde}>
            Bekreft bildet
          </button>
          <button type="button" className="knapp" onClick={() => setVisTekstfelt(true)}>
            Be om nytt bilde
          </button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 8 }}>
        {bilde && (
          <img
            src={bilde}
            alt="Bildet av ovnen"
            className="kamera-bilde"
            style={{ marginBottom: 0 }}
          />
        )}

        <StatusKort status={status === 'bekreftet' ? 'bekreftet' : 'venter'} />

        {visTekstfelt && <Tekstfelt onSend={beOmNyttBilde} />}
      </div>
    </Skjerm>
  )
}

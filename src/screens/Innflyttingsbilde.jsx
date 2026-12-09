import { useState } from 'react'
import Knappbla from '../components/knappbla'
import Knapp from '../components/knapp'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
import Tekstfelt from '../components/Tekstfelt'
import { useSak } from '../state/sak'
import { skrivTid } from '../state/tid'
import '../components/Kamera.css'

// Figma: «4 Utleieren ser bildet og har to valg»
export default function Innflyttingsbilde({ gaTil, gaTilbake }) {
  const { bilde, tid, status, bekreft, beOmNytt } = useSak()
  const [visTekstfelt, setVisTekstfelt] = useState(false)

  // Bruker gruppas funksjon til å formatere tidspunktet.
  let undertekst = 'Fra Alex Berg (leietaker)'
  if (tid) {
    undertekst += ', ' + skrivTid(tid)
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
        onTilbake: visTekstfelt ? () => setVisTekstfelt(false) : gaTilbake,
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
      
          <Knappbla onClick={bekreftBilde}>
            Bekreft bildet
          </Knappbla>
          <Knapp onClick={() => setVisTekstfelt(true)}>
            Be om nytt bilde
          </Knapp>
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

        <StatusKort 
        status={status === 'bekreftet' ? 'bekreftet' : 'venter'} 
        rolle="utleier"
        dato={skrivTid(tid)}
        />

        {visTekstfelt && <Tekstfelt onSend={beOmNyttBilde} />}
      </div>
    </Skjerm>
  )
}

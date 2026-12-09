import Knappbla from '../components/knappbla'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
import BeskjedKort from '../components/BeskjedKort'
import { useSak } from '../state/sak'
import { skrivTid } from '../state/tid'
import '../components/Kamera.css'

// Figma: «6 Utleieren har bedt om nytt bilde»
export default function BedtOmNyttBilde({ gaTil, gaTilbake }) {
  const { forrige, svarTid, status, beskjed } = useSak()
  const bilde = forrige?.bilde

  let undertekst = 'Sendt til Alex Berg (leietaker)'
  if (svarTid) {
    undertekst += ', ' + skrivTid(svarTid)
  }

  return (
    <Skjerm
      topplinje={{
        navn: 'Kari Nilsen',
        rolle: 'utleier',
        tilbakeTekst: 'Saker',
        onTilbake: gaTilbake,
      }}
      tittel="Du har bedt om nytt bilde"
      undertekst={undertekst}
      knapper={
        <Knappbla onClick={() => gaTil('kariVilHaNyttBilde')}>
          Gå videre som Alex (leietaker)
        </Knappbla>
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
        <StatusKort status={status === 'ikkeSendt' ? 'nyttBilde' : status} rolle="utleier" dato={skrivTid(forrige?.tid)} />

        <BeskjedKort overskrift="Din beskjed til Alex" tekst={beskjed} />
        
        <p style={{ margin: 0, font: 'var(--tekst-liten)', color: 'var(--tekst-dempet)' }}>
          Alex tar et nytt bilde. Du bekrefter det når det kommer.
        </p>
      </div>
    </Skjerm>
  )
}

   

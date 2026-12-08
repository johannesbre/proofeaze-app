import ovnEksempel from '../assets/ovn-ved-innflytting.png'
import Knappbla from '../components/knappbla'
import Skjerm from '../components/Skjerm'
import StatusKort from '../components/StatusKort'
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
    <Skjerm
      topplinje={{ onTilbake: () => gaTil('taBilde') }}
      tittel="Bildet er sendt"
      undertekst={undertekst}
      knapper={
        <Knappbla onClick={() => gaTil('innflyttingsbilde')}>
          Gå videre som Kari (utleier)
        </Knappbla>
      }
    >
      <img
        className="sendt-bilde"
        src={sak.bilde || ovnEksempel}
        alt={sak.bilde ? 'Bildet av ovnen som er sendt til Kari' : 'Eksempelbilde av ovnen'}
      />

      <StatusKort dato={tidspunkt} />

      <p className="sendt-beskjed">
        Du får beskjed når Kari har svart. Til da står bildet som «Venter på utleier».
      </p>
    </Skjerm>
  )
}

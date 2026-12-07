import { useState } from 'react'
import TaBilde from './screens/TaBilde'
import SeOverBildet from './screens/SeOverBildet'
import BildetErSendt from './screens/BildetErSendt'
import Innflyttingsbilde from './screens/Innflyttingsbilde'
import BildetErBekreftet from './screens/BildetErBekreftet'
import BedtOmNyttBilde from './screens/BedtOmNyttBilde'
import OvnenVedInnflytting from './screens/OvnenVedInnflytting'
import KariVilHaNyttBilde from './screens/KariVilHaNyttBilde'

// Skjermkartet: hver skjerm har et navn, og knappene bruker gaTil('navn') for å bytte skjerm.
const skjermer = {
  taBilde: TaBilde,
  seOverBildet: SeOverBildet,
  bildetErSendt: BildetErSendt,
  innflyttingsbilde: Innflyttingsbilde,
  bildetErBekreftet: BildetErBekreftet,
  bedtOmNyttBilde: BedtOmNyttBilde,
  ovnenVedInnflytting: OvnenVedInnflytting,
  kariVilHaNyttBilde: KariVilHaNyttBilde,
}

// Med ?skjerm=navn i adressen åpner appen rett på den skjermen, for eksempel ?skjerm=bildetErSendt.
const start = new URLSearchParams(window.location.search).get('skjerm')

export default function App() {
  const [skjerm, setSkjerm] = useState(skjermer[start] ? start : 'taBilde')
  const Skjerm = skjermer[skjerm]
  return <Skjerm gaTil={setSkjerm} />
}

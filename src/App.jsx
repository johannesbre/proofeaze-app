import { useState } from "react";
import TaBilde from "./screens/TaBilde";
import SeOverBildet from "./screens/SeOverBildet";
import BildetErSendt from "./screens/BildetErSendt";
import Innflyttingsbilde from "./screens/Innflyttingsbilde";
import BildetErBekreftet from "./screens/BildetErBekreftet";
import BedtOmNyttBilde from "./screens/BedtOmNyttBilde";
import OvnenVedInnflytting from "./screens/OvnenVedInnflytting";
import KariVilHaNyttBilde from "./screens/KariVilHaNyttBilde";
import Rapportutkastet from "./screens/Rapportutkastet";
import Sammenligningen from './screens/Sammenligningen'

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
  rapportutkastet: Rapportutkastet,
  sammenligningen: Sammenligningen,
};

// Med ?skjerm=navn i adressen åpner appen rett på den skjermen, for eksempel ?skjerm=bildetErSendt.
const start = new URLSearchParams(window.location.search).get("skjerm");

const tilbakeVedDirektelenke = {
  seOverBildet: "taBilde",
  bildetErSendt: "taBilde",
  innflyttingsbilde: "bildetErSendt",
  bildetErBekreftet: "innflyttingsbilde",
  bedtOmNyttBilde: "innflyttingsbilde",
  ovnenVedInnflytting: "bildetErBekreftet",
  kariVilHaNyttBilde: "bedtOmNyttBilde",
  rapportutkastet: 'sammenligningen',
  sammenligningen: 'ovnenVedInnflytting',
};

export default function App() {
  const [historikk, setHistorikk] = useState(() => [
    Object.hasOwn(skjermer, start) ? start : "taBilde",
  ]);
  const skjerm = historikk.at(-1);
  const forrige = historikk.at(-2) ?? tilbakeVedDirektelenke[skjerm];
  const Skjerm = skjermer[skjerm];

  function gaTil(neste) {
    setHistorikk((sti) => {
      if (neste === "bildetErSendt" && sti.at(-1) === "seOverBildet") {
        return [...sti.slice(0, -1), neste];
      }
      return [...sti, neste];
    });
  }

  function gaTilbake() {
    setHistorikk(historikk.length > 1 ? historikk.slice(0, -1) : [forrige]);
  }

  return <Skjerm gaTil={gaTil} gaTilbake={forrige ? gaTilbake : undefined} />;
}

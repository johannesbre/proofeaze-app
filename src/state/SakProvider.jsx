import { useState } from 'react'
import { SakContext } from './sak'

export default function SakProvider({ children }) {
  const [bilde, setBilde] = useState(null) // bildet Alex tok
  const [tid, setTid] = useState(null) // når bildet ble tatt
  const [status, setStatus] = useState('ikkeSendt') // ikkeSendt, venter, bekreftet eller nyttBilde
  const [beskjed, setBeskjed] = useState('') // beskjeden fra Kari når hun vil ha nytt bilde
  const [svarTid, setSvarTid] = useState(null) // når Kari svarte
  const [forrige, setForrige] = useState(null) // forrige bilde og tid, når Kari har bedt om nytt

  // Alex tar et bilde. Tida settes i det sekundet bildet kommer inn i appen.
  function taBilde(fil) {
    setBilde(URL.createObjectURL(fil))
    setTid(new Date())
  }

  function sendBilde() {
    setStatus('venter')
  }

  function bekreft() {
    setStatus('bekreftet')
    setSvarTid(new Date())
  }

  function beOmNytt(tekst) {
    setForrige({ bilde, tid })
    setBeskjed(tekst)
    setStatus('nyttBilde')
    setSvarTid(new Date())
  }

  const verdi = { bilde, tid, status, beskjed, svarTid, forrige, taBilde, sendBilde, bekreft, beOmNytt }
  return <SakContext.Provider value={verdi}>{children}</SakContext.Provider>
}

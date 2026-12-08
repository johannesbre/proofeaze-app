import { useSak } from './sak'
import eksempelbilde from '../assets/ovn-ved-innflytting.png'

function visTid(tidspunkt) {
  if (!tidspunkt) return ''
  const dato = tidspunkt.toLocaleDateString('nb-NO', { day: '2-digit', month: '2-digit', year: 'numeric' })
  const tid = tidspunkt.toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  return `${dato} kl. ${tid.replace(':', '.')}`
}

export default function useBekreftetSak() {
  const { bilde, tid, svarTid, status } = useSak()

  if (status === 'ikkeSendt' && !bilde && !tid && !svarTid) {
    return {
      bilde: eksempelbilde,
      tid: '01.08.2025 kl. 14.32',
      svarTid: '01.08.2025 kl. 18.05',
      status: 'bekreftet',
    }
  }

  return { bilde, tid: visTid(tid), svarTid: visTid(svarTid), status }
}

import { useSak } from './sak'
import { skrivTid } from './tid'
import eksempelbilde from '../assets/ovn-ved-innflytting.png'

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

  return { bilde, tid: skrivTid(tid), svarTid: skrivTid(svarTid), status }
}

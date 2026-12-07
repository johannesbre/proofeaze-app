import { createContext, useContext } from 'react'

// Det felles stedet: det appen husker mellom skjermene.
// Bruk i en skjerm: const { bilde, tid, status, sendBilde } = useSak()
export const SakContext = createContext(null)

export function useSak() {
  return useContext(SakContext)
}

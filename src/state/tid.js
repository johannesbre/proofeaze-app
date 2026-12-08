// Skriver tida slik Figma gjør, for eksempel «01.08.2025 kl. 14.32».
// Bruk i en skjerm: const { tid } = useSak(), og så skrivTid(tid).

function toSiffer(tall) {
  return String(tall).padStart(2, '0')
}

export function skrivTid(dato) {
  if (!dato) return ''
  const dag = toSiffer(dato.getDate())
  const maaned = toSiffer(dato.getMonth() + 1)
  const time = toSiffer(dato.getHours())
  const minutt = toSiffer(dato.getMinutes())
  return `${dag}.${maaned}.${dato.getFullYear()} kl. ${time}.${minutt}`
}

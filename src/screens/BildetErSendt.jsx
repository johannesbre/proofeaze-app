// Figma: «3 Bildet er sendt til utleieren»
export default function BildetErSendt({ gaTil }) {
  return (
    <main>
      <h1>Bildet er sendt</h1>
      <button onClick={() => gaTil('innflyttingsbilde')}>Gå videre som Kari (utleier)</button>
    </main>
  )
}

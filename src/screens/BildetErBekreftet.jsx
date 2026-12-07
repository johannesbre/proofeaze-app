// Figma: «5 Utleieren har bekreftet»
export default function BildetErBekreftet({ gaTil }) {
  return (
    <main>
      <h1>Bildet er bekreftet</h1>
      <button onClick={() => gaTil('ovnenVedInnflytting')}>Gå videre som Alex (leietaker)</button>
    </main>
  )
}

// Figma: «4 Utleieren ser bildet og har to valg»
export default function Innflyttingsbilde({ gaTil }) {
  return (
    <main>
      <h1>Innflyttingsbilde</h1>
      <button onClick={() => gaTil('bildetErBekreftet')}>Bekreft bildet</button>
      <button onClick={() => gaTil('bedtOmNyttBilde')}>Be om nytt bilde</button>
    </main>
  )
}

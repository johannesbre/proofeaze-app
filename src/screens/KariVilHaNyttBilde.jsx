// Figma: «8 Leietakeren ser at utleieren vil ha nytt bilde»
export default function KariVilHaNyttBilde({ gaTil }) {
  return (
    <main>
      <h1>Kari vil ha et nytt bilde</h1>
      <button onClick={() => gaTil('taBilde')}>Ta nytt bilde</button>
    </main>
  )
}

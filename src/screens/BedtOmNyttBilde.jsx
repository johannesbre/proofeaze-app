// Figma: «6 Utleieren har bedt om nytt bilde»
export default function BedtOmNyttBilde({ gaTil }) {
  return (
    <main>
      <h1>Du har bedt om nytt bilde</h1>
      <button onClick={() => gaTil('kariVilHaNyttBilde')}>Gå videre som Alex (leietaker)</button>
    </main>
  )
}

// Figma: «2 Leietakeren ser bildet før det sendes»
export default function SeOverBildet({ gaTil }) {
  return (
    <main>
      <h1>Se over bildet</h1>
      <button onClick={() => gaTil('bildetErSendt')}>Bekreft og send til utleier</button>
      <button onClick={() => gaTil('taBilde')}>Ta nytt bilde</button>
    </main>
  )
}

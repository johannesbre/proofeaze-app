// Figma: «1 Leietakeren tar bildet av ovnen»
export default function TaBilde({ gaTil }) {
  return (
    <main>
      <h1>Ta bilde av ovnen</h1>
      <button onClick={() => gaTil('seOverBildet')}>Ta bilde</button>
    </main>
  )
}

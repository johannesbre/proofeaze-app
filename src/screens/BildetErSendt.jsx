import StatusKort from "../components/StatusKort"
// Figma: «3 Bildet er sendt til utleieren»
export default function BildetErSendt({ gaTil }) {
  const tid = new Date(2025, 7, 1, 14, 32)
  const luft = <div style={{height: 12}}/>

  return (
    <main>
      <h1>Bildet er sendt</h1>
      <div style={{width: 361}}>
       <StatusKort status="venter" rolle="leietaker" tid={tid}/>
       {luft}
       <StatusKort status="venter" rolle="utleier" tid={tid}/>
       {luft}
        <StatusKort status="bekreftet" rolle="leietaker" tid={tid}/>
         {luft}
         <StatusKort status="nyttBilde" rolle="utleier" tid={tid}/>
         {luft}
          <StatusKort status="nyttBilde" rolle="leietaker" tid={tid}/>
        </div>
      <button onClick={() => gaTil('innflyttingsbilde')}>Gå videre som Kari (utleier)</button>
    </main>
  )
}

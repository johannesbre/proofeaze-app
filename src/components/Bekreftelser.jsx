import './Bekreftelser.css'

export default function Bekreftelser({ tid, svarTid }) {
  return (
    <ul className="bekreftelser" aria-label="Hvem har bekreftet bildet">
      <li>
        <strong>Tatt og bekreftet av Alex Berg (leietaker)</strong>
        <span>{tid}</span>
      </li>
      <li>
        <strong>Bekreftet av Kari Nilsen (utleier)</strong>
        <span>{svarTid}</span>
      </li>
    </ul>
  )
}

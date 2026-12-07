import { useId, useState } from 'react'

export default function Tekstfelt({ onSend}) {
    const feltId = useId()
    const [tekst, setTekst] = useState('')
    const kanSende = tekst.trim() !==''

    function sendBeskjed(event) {
        event.preventDefault()

        if (kanSende) {
            onSend?.(tekst.trim())
        }
    }
    return (
     <form
        onSubmit={sendBeskjed}
        style={{display: 'grid', gap: 8, width: '100%', maxWidth: 361 }}
    >
        <label htmlFor={feltId} style={{fontSize: 12, color: '#6D6D72' }}>
            Din beskjed til Alex
        </label>

        <textarea
            id={feltId}
            value={tekst}
            onChange={(event) => setTekst(event.target.value)}
            style={{
                minHeight: 92,
                padding: '10px 12px',
                border: '1px solid #E5E5EA',
                borderRadius: 10,
                backgroundColor: '#F2F2F7',
                color: '#000000',
                font: 'inherit',
                fontSize: 15,
                resize: 'vertical',
            }}
        />

        <button
            type="submit"
            disabled={!kanSende}
            style={{
                minHeight: 50,
                border: 0,
                borderRadius: 14,
                backgroundColor: kanSende ? '#007AFF' : '#E5E5EA',
                color: kanSende ? '#FFFFFF' : '#48484A',
                font: 'inherit',
                fontSize: 17,
                fontWeight: 600,
            }}
        >
            Send beskjed til Alex
        </button>
    </form>
    )
}

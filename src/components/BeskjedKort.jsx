export default function BeskjedKort({ tekst }) {
    return (
        <div
            style={{
                display: 'grid',
                gap: 4,
                maxWidth: 361,
                boxSizing: 'border-box',
                padding: '10px 16px',
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                textAlign: 'left',
                color: '#000000',
                fontSize: 14,
                lineHeight: 1.3,
                overflowWrap: 'anywhere',
            }}
        >
            <div style={{ color: '#6D6D72', fontSize: 12 }}>
                Beskjed fra Kari Nilsen (utleier)
            </div>
            <div>{tekst}</div>
        </div>
    )
}
const stilen = {
    kort: {
        background: "#FFF",
        padding: "9px 16px 14px",
        fontFamily: "Inter, sans-serif",
        borderRadius: 12,
        textAlign: "left",
    },

    dato: {
        fontSize: 13,
        fontWeight: 600,
        lineHeight: "18px",
        letterSpacing: "-0.003em",
        margin: 0,
        color: "#000",
    },

   liten: {
    fontSize: 12, 
    fontWeight: 400,
    lineHeight: "16px",
    margin: 0,
    color: "#6D6D72",
    letterSpacing: 0,
   },

};

export default function StatusKort() {
    return (
        <div style= {stilen.kort}>
            <p style={stilen.dato}>01.08.2025 kl. 14.32</p>
                <p style={stilen.liten}>Tatt av Alex Berg (leietaker)</p>
                </div>
    );
}


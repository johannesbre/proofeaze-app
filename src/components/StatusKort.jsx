const farger = {
    venter: {
        fyll: "var(--oransje)", tekst: "var(--venter)", bakgrunn: "var(--oransje-lys)", ikon: 18,
        dato: "var(--tekst)", tattAv: "var(--tekst-dempet)", 
    },

    bekreftet: {
        fyll: "var(--gronn)", tekst: "var(--bekreftet)", bakgrunn: "var(--gronn-lys)", ikon: 16,
        dato: "var(--tekst-svak)", tattAv: "var(--tekst-svak)",
    },
};


const stilen = {
    kort: {
        background: "var(--gruppe)",
        padding: "9px 16px 14px",
        fontFamily: "var(--skrift)",
        borderRadius: 12,
        textAlign: "left",
    },

    rad: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },

    dato: {
        fontSize: 13,
        fontWeight: 600,
        lineHeight: "18px",
        letterSpacing: "-0.003em",
        margin: 0,
        color: "var(--tekst)",
    },

   liten: {
    fontSize: 12, 
    fontWeight: 400,
    lineHeight: "16px",
    margin: 0,
    color: "var(--tekst-dempet)",
    letterSpacing: 0,
   },

   merke: {
    display: "flex", 
    alignItems: "center",
    gap: 5,
    padding: "3px 6px",
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 15,
    lineHeight: "20px",
    letterSpacing: "-0.009em",
   },

   ikon: {
    color: "#FFF",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
   },

   spor: {
    height: 6, 
    borderRadius: 3,
    background: "#E5E5EA",
    margin: "7px 0 4px",
    overflow: "hidden",
   },
};

export default function StatusKort({status = "venter"}) {
    const farge = farger[status];
    const erBekreftet= status === "bekreftet";

    return (
        <div style= {stilen.kort}>
            <div style ={stilen.rad}>
                <div>
            <p style= {{...stilen.dato, color: farge.dato }}>01.08.2025 kl. 14.32</p>
            <p style={{...stilen.liten, color: farge.tattAv}}>
                 Tatt av Alex Berg (leietaker)
             </p>
                </div>

                <span style={{...stilen.merke, color: farge.tekst, background: farge.bakgrunn}}>
                    <span
                    style ={{
                        ...stilen.ikon,
                        width: farge.ikon,
                        height: farge.ikon,
                        background: farge.fyll,
                    }}
                    >
                        {erBekreftet? "✓" : "?"}
                        </span>
                        {erBekreftet ? "Bekreftet av begge" : "Venter på utleier"}
                        </span>
                        </div>

                        <div style= {stilen.spor}>
                            <div 
                            style={{
                                height: "100%",
                                width: erBekreftet? "100%" : "50%",
                                borderRadius: 3,
                                background: farge.fyll,
                            }}
                            />
                            </div>

                            <p style= {stilen.liten}>
                            {erBekreftet? "Begge har bekreftet." : "1 av 2 har bekreftet. Venter på Kari."}
                            </p>
                            </div>
    );
}


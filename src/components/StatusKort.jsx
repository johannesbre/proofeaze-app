const utgavene = {
    venter: {
        fyll: "var(--oransje)", tekst: "var(--venter)", bakgrunn: "var(--oransje-lys)",
        dato: "var(--tekst)", tattAv: "var(--tekst-dempet)", 
        ikon: 18, tegn: "?", bredde: "50%",
        merke: {leietaker: "Venter på utleier", utleier: "Venter på deg"},
        under: {
            leietaker: "1 av 2 har bekreftet. Venter på Kari.",
            utleier: "1 av 2 har bekreftet. Venter på deg.",
        },
    },

    bekreftet: {
        fyll: "var(--gronn)", tekst: "var(--bekreftet)", bakgrunn: "var(--gronn-lys)",
        dato: "var(--tekst-svak)", tattAv: "var(--tekst-svak)",
        ikon: 16, tegn: "✓", bredde: "100%",
        merke: {leietaker: "Bekreftet av begge", utleier: "Bekreftet av begge"},
        under: {leietaker: "Begge har bekreftet.", utleier: "Begge har bekreftet."},
    },

    nyttBilde: {
        fyll: "var(--oransje)", tekst: "var(--venter)", bakgrunn: "var(--oransje-lys)",
        dato: "var(--tekst)", tattAv: "var(--tekst-dempet)",
        ikon: 18, tegn: "?", bredde: "0%",
        merke: {leietaker: "Ikke bekreftet", utleier: "Ikke bekreftet"},
        under: {leietaker: "Venter på nytt bilde fra deg.", utleier: "Venter på nytt bilde fra Alex."},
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


function visTid(tid){
    if (!tid) return "";
    const to = (tall) => String(tall).padStart(2, "0");
    const dag = `${to(tid.getDate())}.${to(tid.getMonth() + 1)}.${tid.getFullYear()}`;
    return `${dag} kl. ${to(tid.getHours())}.${to(tid.getMinutes())}`;
}

export default function StatusKort({status = "venter", rolle = "leietaker", tid}){
    const utgave = utgavene[status];
    if (!utgave) return null; 

    return (
        <div style= {stilen.kort}>
            <div style ={stilen.rad}>
                <div>
            <p style= {{...stilen.dato, color: utgave.dato }}>{visTid(tid)}</p>
            <p style={{...stilen.liten, color: utgave.tattAv}}>
                 Tatt av Alex Berg (leietaker)
             </p>
                </div>

                <span style={{...stilen.merke, color: utgave.tekst, background: utgave.bakgrunn}}>
                    <span
                    style ={{
                        ...stilen.ikon,
                        width: utgave.ikon,
                        height: utgave.ikon,
                        background: utgave.fyll,
                    }}
                    >
                        {utgave.tegn}
                        </span>
                        {utgave.merke[rolle]}
                      </span>
                     </div>
                     
                        <div style= {stilen.spor}>
                            <div 
                            style={{
                                height: "100%",
                                width: utgave.bredde,
                                borderRadius: 3,
                                background: utgave.fyll,
                            }}
                            />
                            </div>

                            <p style= {stilen.liten}>
                            {utgave.under[rolle]}
                            </p>
                            </div>
    );
}


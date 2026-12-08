

import { useState } from "react";

import Skjerm from "../components/Skjerm";
import StatusKort from "../components/StatusKort";
import Knappbla from "../components/knappbla";
import { useSak } from "../state/sak";

import "./App.css";

export default function BildetErSendt({ gaTil }) {
    const sak = useSak();

    const [visBilde, setVisBilde] = useState(false);
    const [visInformasjon, setVisInformasjon] = useState(false);
    const [bekreftet, setBekreftet] = useState(false);

    function handleTilbake() {
        gaTil(0);
    }

    function handleBekreft() {
        setBekreftet(true);

        // Gå videre til skjermen for bekreftet sak
        gaTil(5);
    }

    return (
        <Skjerm
            tittel={bekreftet ? "Bildet er bekreftet" : "Bildet er sendt"}

            undertekst={
                bekreftet
                    ? "Kari Nilsen har godkjent bildet."
                    : "Til Kari Nilsen (utleier), 01.08.2025 kl. 14.32"
            }

            topplinje={{
                navn: "Alex Berg",
                rolle: "leietaker",
                tilbakeTekst: "Saken",
                onTilbake: handleTilbake
            }}

            knapper={
                <Knappbla
                    onClick={handleBekreft}
                >
                    Gå videre som Kari (utleier)
                </Knappbla>
            }
        >
            <div className="innhold">

                {/* BILDET SOM ER SENDT */}

                {sak.bilde ? (
                    <div className="sendt-bilde-container">

                        <img
                            src={sak.bilde}
                            alt="Bildet som er sendt til Kari"
                            onClick={() => setVisBilde(true)}
                            style={{
                                width: "100%",
                                maxWidth: "400px",
                                borderRadius: "12px",
                                objectFit: "contain",
                                cursor: "pointer"
                            }}
                        />

                        <button
                            className="bilde-knapp"
                            onClick={() => setVisBilde(true)}
                        >
                            Se bildet større
                        </button>

                    </div>
                ) : (
                    <p>Fant ikke bildet.</p>
                )}

                {/* STATUS */}

                <StatusKort
                    status={bekreftet ? "bekreftet" : "venter"}
                />

                <p className="status-tekst">
                    {bekreftet
                        ? "Kari har bekreftet bildet. Dokumentasjonen er godkjent."
                        : "Du får beskjed når Kari har svart. Til da står bildet som «Venter på utleier»."
                    }
                </p>

                {/* SAKSINFORMASJON */}

                <button
                    className="info-knapp"
                    onClick={() =>
                        setVisInformasjon(!visInformasjon)
                    }
                >
                    {visInformasjon
                        ? "Skjul saksinformasjon"
                        : "Vis saksinformasjon"}
                </button>

                {visInformasjon && (
                    <div className="saksinformasjon">

                        <h3>Saksinformasjon</h3>

                        <p>
                            <strong>Leietaker:</strong> Alex Berg
                        </p>

                        <p>
                            <strong>Utleier:</strong> Kari Nilsen
                        </p>

                        <p>
                            <strong>Sendt:</strong> 01.08.2025 kl. 14.32
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {bekreftet ? "Bekreftet" : "Venter på utleier"}
                        </p>

                    </div>
                )}

            </div>

            {/* STOR BILDEVISNING */}

            {visBilde && sak.bilde && (
                <div
                    className="bilde-modal"
                    onClick={() => setVisBilde(false)}
                >
                    <div
                        className="bilde-modal-innhold"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="lukk-bilde"
                            onClick={() => setVisBilde(false)}
                        >
                            ✕
                        </button>

                        <img
                            src={sak.bilde}
                            alt="Stort bilde av dokumentasjonen"
                        />

                        <p>
                            Bildet som ble sendt til Kari Nilsen
                        </p>

                    </div>
                </div>
            )}

        </Skjerm>
    );
}

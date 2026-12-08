

import { useState } from "react";

import Skjerm from "./components/Skjerm";
import StatusKort from "./components/StatusKort";
import Kamera from "./components/Kamera";
import Knappbla from "./components/knappbla";

import "./App.css";

export default function App() {

    const [status, setStatus] = useState("venter");

    function handleTilbake() {
        console.log("Går tilbake til saken");
    }

    function handleBekreft() {
        setStatus("bekreftet");
    }

    return (
        <Skjerm
            tittel="Bildet er sendt"

            undertekst="Til Kari Nilsen (utleier), 01.08.2025 kl. 14.32"

            topplinje={{
                navn: "Alex Berg",

                rolle: "leietaker",
                tilbakeTekst: "Saken",
                onTilbake: handleTilbake
            }}

            knapper={
                <Knappbla onClick={handleBekreft}>
                    Gå videre som Kari (utleier)
                </Knappbla>
            }
        >
            <div className="innhold">

                <Kamera />

                <StatusKort status={status} />

                <p className="status-tekst">
                    {status === "bekreftet"
                        ? "Bildet er nå bekreftet av begge."
                        : "Du får beskjed når Kari har svart. Til da står bildet som «Venter på utleier»."
                    }
                </p>

            </div>

        </Skjerm>
    );}

import "./knappbla.css";

function Knappbla({ children, onClick }) {
    return (
        <button
            className="knappbla"
            onClick={onClick}
            type="button"
        >
            {children}
        </button>
    );
}

export default Knappbla;
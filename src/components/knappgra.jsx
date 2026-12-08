
import "./knappgra.css";

function Knappgra({ children, onClick }) {
    return (
        <button 
            className="knappgra" 
            onClick={onClick}
            type="button"
        >
            {children}
        </button>
    );
}

export default Knappgra;

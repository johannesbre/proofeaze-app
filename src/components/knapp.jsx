
import "./knapp.css";

function Knapp({ children, onClick }) {
    return (
        <button 
            className="knapp" 
            onClick={onClick}
            type="button"
        >
            {children}
        </button>
    );
}

export default Knapp;

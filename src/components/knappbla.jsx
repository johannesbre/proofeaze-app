import "./knappbla.css";

function Knappbla({ children, onClick, href, target, disabled }) {
  if (href) {
    return (
      <a
        className="knappbla"
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className="knappbla"
      onClick={onClick}
      type="button"
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Knappbla;

export default function TopBar({ title, buttonText, onButtonClick }) {
  return (
    <header className="topbar">
      <h3>{title}</h3>
      {buttonText && (
        <button className="new-btn" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </header>
  );
}
export default function ErrorBanner({ message, onClose }) {
  return (
    <div className="error-banner" role="alert">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Dismiss error">
        &times;
      </button>
    </div>
  );
}

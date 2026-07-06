export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box">
      <p className="error-box__title">Couldn't load products</p>
      <p className="error-box__detail">{message}</p>
      {onRetry && (
        <button className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

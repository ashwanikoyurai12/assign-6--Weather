function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert" aria-live="assertive">
      <p>⚠️ {message}</p>
    </div>
  );
}

export default ErrorMessage;

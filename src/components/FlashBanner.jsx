const FlashBanner = ({ type = "success", message, onDismiss }) => {
  if (!message) return null;

  const styles =
    type === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
      : "border-rose-200 bg-rose-50 text-rose-900";

  return (
    <div
      className={`mb-5 flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${styles}`}
      role="alert"
    >
      <p className="font-medium">{message}</p>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="shrink-0 rounded px-2 py-0.5 text-xs font-semibold opacity-80 hover:opacity-100"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
};

export default FlashBanner;

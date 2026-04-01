/** Accessible loading indicator for async fetches and form submits. */
const LoadingSpinner = ({ label = "Loading", className = "" }) => (
  <div
    className={`flex flex-col items-center justify-center gap-3 text-slate-600 ${className}`}
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
    <span
      className="h-10 w-10 animate-spin rounded-full border-2 border-slate-200 border-t-teal-600"
      aria-hidden
    />
    <span className="text-sm font-medium">{label}…</span>
  </div>
);

export default LoadingSpinner;

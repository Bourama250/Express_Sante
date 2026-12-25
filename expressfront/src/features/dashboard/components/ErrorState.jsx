export default function ErrorState({
  title = "Impossible de charger ces informations.",
  description,
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
    >
      <p className="font-semibold">{title}</p>
      {description && <p className="mt-1">{description}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 font-semibold underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
        >
          Réessayer
        </button>
      )}
    </div>
  );
}

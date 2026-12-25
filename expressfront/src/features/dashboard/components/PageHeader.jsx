export default function PageHeader({ title, description, primaryAction }) {
  return (
    <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-[#183238] sm:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64777C]">
            {description}
          </p>
        )}
      </div>
      {primaryAction && (
        <button
          type="button"
          onClick={primaryAction.onClick}
          className="min-h-11 rounded-xl bg-[#087F8C] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
        >
          {primaryAction.label}
        </button>
      )}
    </section>
  );
}

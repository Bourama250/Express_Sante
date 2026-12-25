export default function StatCard({ title, badge, text, accent }) {
  return (
    <article className="rounded-2xl border border-[#DCE8EA] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(24,50,56,0.45)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[#183238]">{title}</h2>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${accent}`}
        >
          {badge}
        </span>
      </div>
      <p className="text-sm leading-6 text-[#64777C]">{text}</p>
    </article>
  );
}

export default function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-[#DCE8EA] bg-white p-6 text-center">
      <p className="font-semibold text-[#183238]">{title}</p>
      {description && (
        <p className="mt-2 text-sm text-[#64777C]">{description}</p>
      )}
    </div>
  );
}

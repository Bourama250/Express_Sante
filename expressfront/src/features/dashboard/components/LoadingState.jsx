export default function LoadingState({ label = "Chargement..." }) {
  return (
    <div
      role="status"
      className="rounded-2xl border border-[#DCE8EA] bg-white p-4 text-sm text-[#64777C]"
    >
      {label}
    </div>
  );
}

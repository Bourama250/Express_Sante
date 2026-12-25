const statusStyles = {
  success: "bg-emerald-50 text-emerald-700",
  completed: "bg-emerald-50 text-emerald-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  paid: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  waiting: "bg-amber-50 text-amber-700",
  progress: "bg-blue-50 text-blue-700",
  in_progress: "bg-blue-50 text-blue-700",
  cancelled: "bg-red-50 text-red-700",
  failed: "bg-red-50 text-red-700",
};

export default function StatusBadge({ status }) {
  const normalized = String(status ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
  const style = statusStyles[normalized] ?? "bg-slate-100 text-slate-700";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}
    >
      {status || "Non renseigné"}
    </span>
  );
}

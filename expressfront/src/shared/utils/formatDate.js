export function formatDate(value) {
  if (!value) return "Date non précisée";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

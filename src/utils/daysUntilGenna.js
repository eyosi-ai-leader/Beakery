export default function daysUntilGenna() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const genna = new Date(now.getFullYear(), 0, 7);
  if (genna < today) genna.setFullYear(now.getFullYear() + 1);
  return Math.round((genna - today) / 864e5);
}
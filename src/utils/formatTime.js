export default function formatTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  const time = date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "numeric",
    hour12: true
  });

  if (isToday) return time;
  if (isYesterday) return "Yesterday";

  const day = date.toLocaleDateString([], { weekday: "short" });
  return `${day}, ${time}`;
}

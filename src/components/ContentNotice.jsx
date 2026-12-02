export default function ContentNotice({ message }) {
  if (!message) return null;

  return (
    <aside
      className="mx-auto mt-3 flex max-w-6xl items-start gap-3 px-6 text-xs leading-relaxed text-muted md:px-12"
      role="status"
    >
      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
      <p>{message}</p>
    </aside>
  );
}

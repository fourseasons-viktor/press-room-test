export default function PlaceholderImage({
  src,
  description,
  className = "",
  label = "Image",
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden border border-[#bdbdbd] bg-[#e7e7e7] text-center text-[9px] uppercase tracking-[0.06em] text-ink ${className}`}
      role="img"
      aria-label={description || label}
      style={
        src
          ? {
              backgroundImage: `url("${src}")`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }
          : undefined
      }
    >
      {!src && (
        <span className="px-3">
          <strong className="block font-semibold">[ {label} ]</strong>
          {description && <span className="mt-1 block">{description}</span>}
        </span>
      )}
    </div>
  );
}

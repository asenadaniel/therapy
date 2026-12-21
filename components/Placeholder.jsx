export default function Placeholder({
  label = "Image placeholder",
  className = "",
  portrait = false,
}) {
  return (
    <div
      className={`image-placeholder ${portrait ? "portrait" : ""} ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="placeholder-mark">✳</span>
      <span>{label}</span>
    </div>
  );
}

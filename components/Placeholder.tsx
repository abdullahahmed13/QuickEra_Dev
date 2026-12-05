export default function Placeholder({
  label,
  className = "aspect-[4/3]",
  tone = "light",
  note = "Placeholder image",
  labelPosition = "bottom",
}: {
  label: string;
  className?: string;
  tone?: "light" | "ink" | "olive";
  note?: string;
  labelPosition?: "top" | "bottom";
}) {
  const tones = { light: "", ink: "ph-ink", olive: "ph-olive" };
  return (
    <div className={`ph ${tones[tone]} ${labelPosition === "top" ? "items-start" : ""} ${className}`} role="img" aria-label={`${note}: ${label}`}>
      <span className="ph-label">{label}</span>
    </div>
  );
}

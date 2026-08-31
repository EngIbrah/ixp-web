type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accentWord?: string;
  descriptionClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  accentWord,
  descriptionClassName = "max-w-none w-full", // Default to full width
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  const renderedTitle = accentWord
    ? title.split(accentWord).map((part, i, arr) => (
        <span key={i}>
          {part}
          {i < arr.length - 1 && <span className="text-brand-blue">{accentWord}</span>}
        </span>
      ))
    : title;

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900">
        {renderedTitle}
      </h2>
      {description && (
        <p className={`${descriptionClassName} text-ink-600 leading-relaxed`}>
          {description}
        </p>
      )}
    </div>
  );
}
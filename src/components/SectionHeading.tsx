export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2C149]">
          {eyebrow}
        </span>
      </div>
      <h2 className="type-h2 mt-3 font-serif font-normal text-white">
        {title}
        {highlight && (
          <>
            {" "}
            <em className="italic text-[#FFCF00]">{highlight}</em>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-3.5 text-base font-normal leading-relaxed text-[#C9C9C9]">
          {description}
        </p>
      )}
    </div>
  );
}

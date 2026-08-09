interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">
        <span className="text-gradient">{title}</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">{description}</p>
    </div>
  );
}

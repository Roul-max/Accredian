interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center flex flex-col items-center' : 'text-left'}`}>
      <h2 className="text-4xl md:text-5xl font-display font-semibold text-[#11141D] tracking-tight mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-[#525866] max-w-2xl font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

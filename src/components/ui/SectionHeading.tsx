interface SectionHeadingProps {
  eyebrow: string;
  titlePrefix?: string;
  titleHighlight: string;
  titleSuffix?: string;
  align?: 'center' | 'left';
  breakAfterPrefix?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  titlePrefix = '',
  titleHighlight,
  titleSuffix = '',
  align = 'center',
  breakAfterPrefix = false,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center' : 'text-left'} ${className}`}>
      <p className="text-[13px] font-medium tracking-[0.01em] text-[#4A4A4A]">
        {eyebrow}
      </p>
      <h2 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[34px]">
        {titlePrefix && <span>{titlePrefix} </span>}
        {breakAfterPrefix && <br className="hidden sm:inline" />}
        <span className="text-[#B88E4A]">{titleHighlight}</span>
        {titleSuffix && <span> {titleSuffix}</span>}
      </h2>
    </div>
  );
}

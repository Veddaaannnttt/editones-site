interface SectionHeadingProps {
  title: string;
  subhead?: string;
  align?: 'left' | 'center';
}

/**
 * Shared editorial section heading: oversized Chivo title
 * with an optional Prociono subhead.
 */
export function SectionHeading({ title, subhead, align = 'left' }: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? 'items-center text-center' : 'items-start'
      }`}
    >
      <h2 className="font-display-chivo font-black text-[40px] leading-[0.95] tracking-[-0.035em] md:text-[64px] lg:text-[80px] text-white uppercase text-balance">
        {title}
      </h2>
      {subhead && (
        <p className="font-subhead-prociono text-[22px] md:text-[26px] leading-[1.35] text-white/85 max-w-2xl text-pretty">
          {subhead}
        </p>
      )}
    </div>
  );
}

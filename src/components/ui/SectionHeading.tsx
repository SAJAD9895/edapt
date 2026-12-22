import { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  children,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-3xl ${alignClass}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] mb-4 ${
            dark ? 'text-[#2DD4B0]' : 'text-[#009976]'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-[#2DD4B0]' : 'bg-[#00C49A]'}`}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] tracking-[-0.03em] ${
          dark ? 'text-white' : 'text-[#0A2540]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-[#4A5B6E]'
          }`}
        >
          {description}
        </p>
      )}
      {children}
    </Reveal>
  );
}

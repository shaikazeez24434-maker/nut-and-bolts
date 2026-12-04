import Reveal from './Reveal.jsx';

/**
 * Consistent eyebrow + title + intro block used at the top of each section.
 */
export default function SectionHeading({ eyebrow, title, intro, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="font-display text-sm font-semibold tracking-[0.3em] text-fire uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {intro && <p className="max-w-2xl text-base leading-relaxed text-silver/80 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

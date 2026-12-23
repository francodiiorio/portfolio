import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: string;
};

/** Encabezado editorial: filete, número de sección y título en serif. */
export default function SectionHeading({ index, label, title, intro, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="flex items-baseline justify-between gap-4 border-t border-ink pt-4">
        <p className="eyebrow text-ink">
          <span className="text-clay">{index}</span>
          <span className="mx-2 text-ink-400">/</span>
          {label}
        </p>
        {aside && <p className="eyebrow hidden sm:block">{aside}</p>}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="display text-[2.6rem] leading-[1.02] sm:text-6xl lg:col-span-8">{title}</h2>
        {intro && (
          <p className="max-w-md leading-relaxed text-ink-500 lg:col-span-4">{intro}</p>
        )}
      </div>
    </Reveal>
  );
}

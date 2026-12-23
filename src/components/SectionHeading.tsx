import Reveal from "./Reveal";

type SectionHeadingProps = {
  note: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
};

/** Título de sección con una nota escrita a mano arriba, como en el cuaderno. */
export default function SectionHeading({ note, title, intro }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="origin-left -rotate-2 font-hand text-[1.65rem] leading-none text-pen">{note}</p>
      <h2 className="title mt-3 text-[2.9rem] leading-[0.95] sm:text-6xl lg:text-7xl">{title}</h2>
      {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed">{intro}</p>}
    </Reveal>
  );
}

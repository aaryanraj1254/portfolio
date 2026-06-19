import Reveal from "@/components/Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  id?: string;
};

export default function SectionHeading({ eyebrow, title, subtitle, id }: Props) {
  return (
    <Reveal as="header" className="mb-12 max-w-2xl scroll-mt-24">
      <div id={id}>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-400">{subtitle}</p>}
      </div>
    </Reveal>
  );
}

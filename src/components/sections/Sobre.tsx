import { Section } from '../ui/Section';

export function Sobre() {
  return (
    <Section id="sobre" containerSize="sm">
      <div className="text-center">
        <h2 className="mb-6 text-4xl font-bold text-secondary-800 sm:text-5xl">
          Sobre Nós
        </h2>
        <div className="mx-auto h-1 w-20 rounded-full bg-primary-500" />
        <p className="mt-6 text-lg leading-relaxed text-neutral-600">
          O Instituto Chiara Luce nasce da missão de unir a expressão artística
          à espiritualidade, promovendo estudos, formações e produções que
          dialogam com a tradição da iconografia sacra e as linguagens
          contemporâneas da atuação.
        </p>
      </div>
    </Section>
  );
}

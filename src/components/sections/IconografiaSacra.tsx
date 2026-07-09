import { Section } from '../ui/Section';
import { Button } from '../ui/Button';

export function IconografiaSacra() {
  return (
    <Section id="iconografia-sacra" containerSize="sm">
      <div className="text-center">
        <h2 className="mb-6 text-4xl font-bold text-secondary-800 sm:text-5xl">
          Iconografia Sacra
        </h2>
        <div className="mx-auto h-1 w-20 rounded-full bg-primary-500" />
        <p className="mt-6 text-lg leading-relaxed text-neutral-600">
          A iconografia sacra é uma janela para o transcendente. No Instituto
          Chiara Luce, estudamos, ensinamos e produzimos obras que dialogam com
          a rica tradição da arte sacra, desde os mestres bizantinos até as
          expressões contemporâneas.
        </p>
        <div className="mt-8">
          <Button variant="primary" size="lg">
            Saiba mais
          </Button>
        </div>
      </div>
    </Section>
  );
}

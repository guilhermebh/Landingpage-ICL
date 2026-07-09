import { Section } from '../ui/Section';

const areas = [
  {
    title: 'Artes Cênicas',
    description:
      'Formação e pesquisa em atuação teatral, direção e dramaturgia com enfoque na expressão do sagrado.',
    icon: '🎭',
  },
  {
    title: 'Iconografia Sacra',
    description:
      'Estudo e produção de iconografia sacra, preservando técnicas tradicionais e explorando novas linguagens visuais.',
    icon: '🖼️',
  },
  {
    title: 'Espiritualidade & Arte',
    description:
      'Programas que integram práticas contemplativas à criação artística como caminho de transformação.',
    icon: '✨',
  },
];

export function AreasAtuacao() {
  return (
    <Section id="areas" className="bg-neutral-100">
      <div className="text-center">
        <h2 className="mb-6 text-4xl font-bold text-secondary-800 sm:text-5xl">
          Áreas de Atuação
        </h2>
        <div className="mx-auto h-1 w-20 rounded-full bg-primary-500" />
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area) => (
          <article
            key={area.title}
            className="rounded-lg bg-white p-8 shadow-md transition-shadow hover:shadow-lg"
          >
            <div className="mb-4 text-4xl" aria-hidden="true">
              {area.icon}
            </div>
            <h3 className="mb-3 text-xl font-bold text-secondary-700">
              {area.title}
            </h3>
            <p className="leading-relaxed text-neutral-600">
              {area.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 text-white">
      <div className="mx-auto max-w-container px-4 text-center sm:px-6 lg:px-8">
        <h1 className="mb-4 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          Instituto Chiara Luce
        </h1>
        <p className="mx-auto mb-8 max-w-container-xs text-lg text-neutral-200 sm:text-xl">
          Luz, Arte e Transcendência — explorando a interseção entre a atuação
          cênica e a iconografia sacra.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button as="a" href="#sobre" variant="primary" size="lg">
            Conheça mais
          </Button>
          <Button as="a" href="#areas" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
            Áreas de Atuação
          </Button>
        </div>
      </div>
    </section>
  );
}

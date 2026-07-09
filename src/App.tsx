import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Sobre } from './components/sections/Sobre';
import { AreasAtuacao } from './components/sections/AreasAtuacao';
import { IconografiaSacra } from './components/sections/IconografiaSacra';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <AreasAtuacao />
        <IconografiaSacra />
      </main>
    </>
  );
}

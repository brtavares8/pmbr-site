import { Helmet } from 'react-helmet-async';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PortfolioGrid } from '../components/sections/PortfolioGrid';

export function Portefolio() {
  useScrollToTop();

  return (
    <>
      <Helmet>
        <title>Portefólio - PMBR Remodelações</title>
        <meta
          name="description"
          content="Veja alguns dos nossos projetos de remodelação realizados com sucesso."
        />
      </Helmet>

      <Hero
        title="Nosso Portefólio"
        subtitle="Conheça alguns dos nossos projetos mais recentes"
        backgroundImage="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop"
      />

      {/* Portfolio Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Projetos Realizados"
            subtitle="Filtre por categoria para ver projetos específicos"
            className="mb-12"
          />

          <PortfolioGrid />
        </div>
      </section>
    </>
  );
}

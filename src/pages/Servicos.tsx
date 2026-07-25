import { Helmet } from 'react-helmet-async';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/sections/ServiceCard';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Hammer, Home, Wrench } from 'lucide-react';
import { SERVICES_DETAILS } from '../lib/constants';

export function Servicos() {
  useScrollToTop();

  const iconMap = {
    'Remodelação total de imóvel': Home,
    'Remodelação parcial de imóvel': Hammer,
    'Outros serviços de construção': Wrench,
  };

  return (
    <>
      <Helmet>
        <title>Serviços - PMBR Remodelações</title>
        <meta
          name="description"
          content="Conheça os nossos serviços de remodelação total, parcial e outros serviços de construção de qualidade."
        />
      </Helmet>

      <Hero
        title="Nossos Serviços"
        subtitle="Soluções completas em remodelação e construção adaptadas às suas necessidades"
        backgroundImage="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop"
      />

      {/* Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="O Que Oferecemos"
            subtitle="Serviços profissionais e de qualidade para cada tipo de projeto"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES_DETAILS.map((service) => {
              const IconComponent = iconMap[service.tipo as keyof typeof iconMap];
              return (
                <ServiceCard
                  key={service.tipo}
                  icon={IconComponent}
                  title={service.tipo}
                  description={service.descricao}
                  items={service.inclui}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para Começar?</h2>
          <p className="text-xl mb-8 leading-relaxed">
            Entre em contacto connosco para discutir o seu projeto. Fornecemos orçamentos
            detalhados e sem compromisso para ajudá-lo a transformar o seu espaço.
          </p>
          <Link to="/contactos">
            <Button variant="secondary" size="lg">
              Solicitar Orçamento
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

import { Helmet } from 'react-helmet-async';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { COMPANY_VALUES } from '../lib/constants';
import { useInView } from '../hooks/useInView';

export function QuemSomos() {
  useScrollToTop();
  const { ref: historyRef, isInView: historyInView } = useInView();
  const { ref: valuesRef, isInView: valuesInView } = useInView();

  return (
    <>
      <Helmet>
        <title>Quem Somos - PMBR Remodelações</title>
        <meta
          name="description"
          content="Conheça a PMBR Remodelações, especialistas em remodelações e serviços de construção com experiência e dedicação ao detalhe."
        />
      </Helmet>

      <Hero
        title="PMBR Remodelações e Serviços"
        subtitle="Transformando espaços com qualidade, profissionalismo e dedicação ao detalhe desde há muitos anos"
        backgroundImage="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop"
      />

      {/* História */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div
            ref={historyRef}
            className={`transition-all duration-600 ${
              historyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <SectionHeading
              title="A Nossa História"
              subtitle="Mais de duas décadas a servir a comunidade"
              className="mb-12"
            />
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              A PMBR Remodelações é uma empresa com uma longa história de excelência em serviços de
              remodelação e construção. Desde a nossa fundação, dedicamos-nos a transformar espaços
              residenciais e comerciais em ambientes modernos, funcionais e atraentes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Com uma equipa experiente de profissionais especializados, trabalhamos diretamente com
              os nossos clientes para compreender as suas necessidades e visões, garantindo que cada
              projeto seja executado com a máxima qualidade e atenção ao detalhe.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              O nosso compromisso é simples: entregar obras de qualidade superior, cumprir prazos
              acordados e manter uma relação de confiança duradoura com cada cliente.
            </p>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Missão e Valores"
            subtitle="Princípios que guiam o nosso trabalho diariamente"
            className="mb-12"
          />

          <div ref={valuesRef} className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-600 ${
            valuesInView ? 'opacity-100' : 'opacity-0'
          }`}>
            {COMPANY_VALUES.map((value, index) => (
              <div
                key={index}
                className={`transition-all duration-600 ${
                  valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <Card className="text-center">
                  <h3 className="text-2xl font-bold text-accent mb-4">{value.titulo}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.descricao}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-accent mb-2">20+</div>
              <p className="text-lg">Anos de Experiência</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-2">500+</div>
              <p className="text-lg">Projetos Concluídos</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent mb-2">100%</div>
              <p className="text-lg">Clientes Satisfeitos</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

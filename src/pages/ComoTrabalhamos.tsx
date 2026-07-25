import { Helmet } from 'react-helmet-async';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProcessStep } from '../components/sections/ProcessStep';
import { PROCESS_STEPS } from '../lib/constants';

export function ComoTrabalhamos() {
  useScrollToTop();

  return (
    <>
      <Helmet>
        <title>Como Trabalhamos - PMBR Remodelações</title>
        <meta
          name="description"
          content="Conheça o nosso processo de trabalho em 5 passos simples: desde o contacto inicial até à entrega final."
        />
      </Helmet>

      <Hero
        title="Como Trabalhamos"
        subtitle="Um processo transparente e profissional do início ao fim"
        backgroundImage="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop"
      />

      {/* Process */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            title="O Nosso Processo"
            subtitle="5 passos simples para transformar o seu espaço"
            className="mb-16"
          />

          <div className="space-y-12 lg:space-y-16">
            {PROCESS_STEPS.map((step, index) => (
              <ProcessStep
                key={step.numero}
                {...step}
                isLast={index === PROCESS_STEPS.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Porquê Escolher-nos?"
            subtitle="Benefícios de trabalhar com a PMBR"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Experiência', description: 'Mais de 20 anos no mercado' },
              { title: 'Qualidade', description: 'Materiais e acabamentos premium' },
              { title: 'Profissionalismo', description: 'Equipa qualificada e dedicada' },
              { title: 'Transparência', description: 'Orçamentos claros e sem surpresas' },
              { title: 'Prazos', description: 'Cumprimento rigoroso de datas' },
              { title: 'Garantia', description: 'Acompanhamento pós-obra' },
              { title: 'Flexibilidade', description: 'Soluções adaptadas às suas necessidades' },
              { title: 'Confiança', description: 'Referências de clientes satisfeitos' },
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-primary mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

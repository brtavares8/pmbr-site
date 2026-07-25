import { Helmet } from 'react-helmet-async';
import { useScrollToTop } from '../hooks/useScrollToTop';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ContactForm } from '../components/sections/ContactForm';
import { COMPANY } from '../lib/constants';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Contactos() {
  useScrollToTop();

  const googleMapsUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3109.1234567890123!2d-9.2421!3d38.6639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDM5JzUwLjQiTiA5wrAxNCczNC4zIlc!5e0!3m2!1spt-PT!2spt!4v1234567890`;

  return (
    <>
      <Helmet>
        <title>Contactos - PMBR Remodelações</title>
        <meta
          name="description"
          content="Entre em contacto connosco para solicitar um orçamento. Estamos ao seu dispor!"
        />
      </Helmet>

      <Hero
        title="Contactos"
        subtitle="Estamos prontos para ajudar a transformar o seu espaço"
        backgroundImage="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&h=600&fit=crop"
      />

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Entre em Contacto"
            subtitle="Temos prazer em responder às suas questões e discutir o seu projeto"
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Telemóvel</h3>
                  <div className="space-y-1">
                    <a
                      href={`tel:${COMPANY.phones[0]}`}
                      className="text-gray-600 hover:text-accent transition-colors block"
                    >
                      {COMPANY.phones[0]}
                    </a>
                    <a
                      href={`tel:${COMPANY.phones[1]}`}
                      className="text-gray-600 hover:text-accent transition-colors block"
                    >
                      {COMPANY.phones[1]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Email</h3>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${COMPANY.emailGeral}`}
                      className="text-gray-600 hover:text-accent transition-colors block"
                    >
                      {COMPANY.emailGeral}
                    </a>
                    <a
                      href={`mailto:${COMPANY.emailOrcamentos}`}
                      className="text-gray-600 hover:text-accent transition-colors block text-sm"
                    >
                      {COMPANY.emailOrcamentos} (orçamentos)
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Morada</h3>
                  <p className="text-gray-600">{COMPANY.address}</p>
                  <p className="text-gray-600 text-sm mt-1">NIPC: {COMPANY.nipc}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-1">Horário</h3>
                  <p className="text-gray-600">Segunda a Sexta: 8h - 18h</p>
                  <p className="text-gray-600">Sábado: 9h - 13h</p>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-lg overflow-hidden shadow-md h-64">
                <iframe
                  src={googleMapsUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização PMBR Remodelações"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-neutral-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-primary mb-6">Formulário de Contacto</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

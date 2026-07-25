import { MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY } from '../../lib/constants';

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">{COMPANY.name}</h3>
            <p className="text-gray-300 text-sm">
              Especialistas em remodelações e serviços de construção de qualidade,
              com experiência e dedicação ao detalhe.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${COMPANY.phones[0]}`}
                className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{COMPANY.phones[0]}</span>
              </a>
              <a
                href={`tel:${COMPANY.phones[1]}`}
                className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{COMPANY.phones[1]}</span>
              </a>
              <a
                href={`mailto:${COMPANY.emailGeral}`}
                className="flex items-center gap-2 text-gray-300 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">{COMPANY.emailGeral}</span>
              </a>
            </div>
          </div>

          {/* Address */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Morada</h4>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
              <div className="text-gray-300 text-sm">
                <p>{COMPANY.address}</p>
                <p className="mt-2">NIPC: {COMPANY.nipc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-light pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2024 {COMPANY.name}. Todos os direitos reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

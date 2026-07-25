import { useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { X } from 'lucide-react';
import type { PortfolioItem as PortfolioItemType } from '../../lib/types';

interface PortfolioItemProps extends PortfolioItemType {}

export function PortfolioItem({
  titulo,
  imagem,
  descricao,
}: PortfolioItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { ref, isInView } = useInView(0.2);

  return (
    <>
      <div
        ref={ref}
        className={`cursor-pointer group relative overflow-hidden rounded-xl h-64 transition-all duration-600 ${
          isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
        onClick={() => setIsOpen(true)}
      >
        <img
          src={imagem}
          alt={titulo}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-4">
            <h3 className="text-xl font-bold mb-2">{titulo}</h3>
            <p className="text-sm">{descricao}</p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-w-4xl w-full scale-100 animate-scaleIn" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-accent transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={imagem}
              alt={titulo}
              className="w-full h-auto rounded-xl"
            />
            <div className="mt-4 text-white">
              <h3 className="text-2xl font-bold mb-2">{titulo}</h3>
              <p className="text-gray-300">{descricao}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

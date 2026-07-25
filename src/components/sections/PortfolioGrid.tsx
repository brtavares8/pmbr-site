import { useState } from 'react';
import { portfolioProjects } from '../../data/portfolio';
import { PortfolioItem } from './PortfolioItem';
import type { ServiceType } from '../../lib/types';

const categories: ServiceType[] = [
  "Remodelação total de imóvel",
  "Remodelação parcial de imóvel",
  "Outros serviços de construção",
];

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceType | null>(null);

  const filteredProjects = selectedCategory
    ? portfolioProjects.filter((p) => p.categoria === selectedCategory)
    : portfolioProjects;

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            selectedCategory === null
              ? 'bg-accent text-white'
              : 'bg-white text-primary border-2 border-accent hover:border-accent-light'
          }`}
        >
          Todos
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              selectedCategory === category
                ? 'bg-accent text-white'
                : 'bg-white text-primary border-2 border-accent hover:border-accent-light'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <PortfolioItem key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}

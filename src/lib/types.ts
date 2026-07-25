export type ServiceType =
  | "Remodelação total de imóvel"
  | "Remodelação parcial de imóvel"
  | "Outros serviços de construção";

export interface PortfolioItem {
  id: string;
  titulo: string;
  categoria: ServiceType;
  imagem: string;
  descricao: string;
}

export interface ProcessStep {
  numero: number;
  titulo: string;
  descricao: string;
  icon: string;
}

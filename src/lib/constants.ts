import type { ServiceType, ProcessStep } from './types';

export const COMPANY = {
  name: "PMBR Remodelações e Serviços Lda",
  nipc: "519 056 973",
  address: "Rua da Paz 60, 2820-344 Charneca da Caparica",
  contactName: "Paulo Reis",
  phones: ["926 379 395", "926 812 398"],
  emailGeral: "geral@pmbr.pt",
  emailOrcamentos: "orcamentos@pmbr.pt",
} as const;

export const SERVICE_TYPES: readonly ServiceType[] = [
  "Remodelação total de imóvel",
  "Remodelação parcial de imóvel",
  "Outros serviços de construção",
] as const;

export const SERVICES_DETAILS = [
  {
    tipo: "Remodelação total de imóvel" as const,
    descricao:
      "Transformação completa do seu imóvel com renovação de todas as áreas, desde estrutura a acabamentos finais.",
    inclui: [
      "Consultoria e projeto",
      "Reparação estrutural",
      "Renovação elétrica e hidráulica",
      "Pavimentação e revestimentos",
      "Pintura e acabamentos",
      "Acompanhamento total",
    ],
  },
  {
    tipo: "Remodelação parcial de imóvel" as const,
    descricao:
      "Reformulação seletiva de espaços específicos da sua casa ou negócio.",
    inclui: [
      "Cozinhas e casas de banho",
      "Salas de estar",
      "Quartos",
      "Áreas externas",
      "Revestimentos seletivos",
      "Instalações específicas",
    ],
  },
  {
    tipo: "Outros serviços de construção" as const,
    descricao:
      "Serviços especializados de construção e reparação para projetos diversos.",
    inclui: [
      "Reparações pontuais",
      "Ampliações",
      "Construção de estruturas",
      "Trabalhos de carpintaria",
      "Isolamento térmico",
      "Consultoria técnica",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    numero: 1,
    titulo: "Contacto Inicial",
    descricao:
      "Entra em contacto connosco para descrever o seu projeto e necessidades.",
    icon: "Phone",
  },
  {
    numero: 2,
    titulo: "Visita Técnica e Levantamento",
    descricao:
      "Realizamos uma visita ao local para avaliar o estado e compreender os detalhes do projeto.",
    icon: "ClipboardList",
  },
  {
    numero: 3,
    titulo: "Orçamento Detalhado",
    descricao:
      "Elaboramos um orçamento completo e transparente para o seu projeto.",
    icon: "FileText",
  },
  {
    numero: 4,
    titulo: "Execução da Obra",
    descricao:
      "Iniciamos os trabalhos com profissionalismo, respeito pelos prazos e qualidade garantida.",
    icon: "Hammer",
  },
  {
    numero: 5,
    titulo: "Entrega e Acompanhamento Pós-Obra",
    descricao:
      "Entrega do projeto finalizado com acompanhamento e suporte após conclusão.",
    icon: "CheckCircle",
  },
];

export const COMPANY_VALUES = [
  {
    titulo: "Qualidade",
    descricao:
      "Excelência em cada detalhe, utilizando materiais de qualidade e técnicas consolidadas.",
  },
  {
    titulo: "Confiança",
    descricao:
      "Transparência total, cumprimento de compromissos e relacionamento duradouro com clientes.",
  },
  {
    titulo: "Cumprimento de Prazos",
    descricao:
      "Respeito rigoroso pelos prazos acordados, garantindo previsibilidade nos seus projetos.",
  },
];

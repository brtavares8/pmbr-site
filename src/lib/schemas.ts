import { z } from 'zod';

export const contactFormSchema = z.object({
  nome: z.string().min(2, "Nome demasiado curto"),
  email: z.string().email("Email inválido"),
  telefone: z.string().optional().or(z.literal("")),
  localizacao: z.string().min(2, "Indique a localização/região do imóvel"),
  morada: z.string().optional().or(z.literal("")),
  tipoServico: z.enum([
    "Remodelação total de imóvel",
    "Remodelação parcial de imóvel",
    "Outros serviços de construção",
  ], { errorMap: () => ({ message: "Selecione um tipo de serviço" }) }),
  descricao: z.string().min(20, "Descreva com mais detalhe os trabalhos pretendidos"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

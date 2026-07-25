# PMBR Remodelações e Serviços - Website Institucional

Site institucional moderno e responsivo para a PMBR Remodelações e Serviços Lda, especialista em remodelações e serviços de construção.

## Funcionalidades

- 📱 Design completamente responsivo (mobile, tablet, desktop)
- 🎨 Paleta de cores customizada (azul-carvão e terracota)
- ✨ Animações sutis com Framer Motion
- 🔍 SEO otimizado com React Helmet
- 📋 Formulário de contacto com validação Zod
- 🖼️ Galeria de portfólio com filtros
- 🗺️ Mapa integrado do Google Maps
- ⚡ Performance otimizada (Lighthouse-ready)

## Stack Técnico

- **React 18** + TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **React Router v6** para navegação
- **React Hook Form** + **Zod** para validação
- **Framer Motion** para animações
- **Lucide React** para ícones
- **React Helmet Async** para SEO

## Instalação

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Setup

1. Clone o repositório ou copie os ficheiros
2. Instale as dependências:

```bash
npm install
```

3. Configure o ficheiro `.env`:

```bash
cp .env.example .env
```

4. Edite o `.env` e configure o endpoint do formulário (Web3Forms ou Formspree)

## Desenvolvimento

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O site estará disponível em `http://localhost:5173`

## Build para Produção

Crie a versão otimizada para produção:

```bash
npm run build
```

Os ficheiros compilados estarão na pasta `dist/`.

## Deploy

O site está pronto para ser deployado em:

- **Vercel** - Integração automática com GitHub
- **Netlify** - Integração automática com GitHub
- **AWS S3 + CloudFront**
- **GitHub Pages**
- Qualquer servidor que suporte Static Site Hosting

### Exemplo Vercel

1. Push do código para GitHub
2. Conecte o repositório no Vercel
3. Defina as variáveis de ambiente `.env`
4. Deploy automático em cada push

## Configuração do Formulário de Contacto

O formulário utiliza um serviço externo para envio de emails. Escolha um:

### Opção 1: Web3Forms (Recomendado)

1. Vá a https://web3forms.com
2. Crie uma conta e copie a sua **Access Key**
3. Configure no `.env`:

```env
VITE_FORM_ENDPOINT=https://api.web3forms.com/api/send
VITE_FORM_ACCESS_KEY=sua_chave_aqui
```

### Opção 2: Formspree

1. Vá a https://formspree.io
2. Crie um novo form e copie o ID
3. Configure no `.env`:

```env
VITE_FORM_ENDPOINT=https://formspree.io/f/seu_form_id
VITE_FORM_ACCESS_KEY=sua_chave_aqui
```

## Estrutura do Projeto

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── FormField.tsx
│   │   └── SectionHeading.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── ServiceCard.tsx
│       ├── ProcessStep.tsx
│       ├── PortfolioItem.tsx
│       ├── PortfolioGrid.tsx
│       └── ContactForm.tsx
├── pages/
│   ├── QuemSomos.tsx
│   ├── Servicos.tsx
│   ├── ComoTrabalhamos.tsx
│   ├── Portefolio.tsx
│   ├── Contactos.tsx
│   └── NotFound.tsx
├── lib/
│   ├── constants.ts
│   ├── schemas.ts
│   ├── types.ts
│   └── utils.ts
├── hooks/
│   ├── useScrollToTop.ts
│   └── useInView.ts
├── data/
│   └── portfolio.ts
└── App.tsx
```

## Personalização

### Dados da Empresa

Edite `src/lib/constants.ts` para atualizar:
- Nome, NIPC, morada
- Telefones e emails
- Tipos de serviços
- Descrição de valores

### Portfólio

Edite `src/data/portfolio.ts` para adicionar/modificar projectos.

### Cores

Customize as cores em `tailwind.config.ts`:

```typescript
colors: {
  primary: { DEFAULT: '#1E2A38', light: '#2C3E50' },
  accent: { DEFAULT: '#C1440E', light: '#E85D2C' },
}
```

### Tipografia

Modifique as fontes em `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=SuaFont:wght@...&display=swap');
```

## Performance

Lighthouse Metrics (meta):
- 🟢 Performance: 90+
- 🟢 Accessibility: 95+
- 🟢 Best Practices: 95+
- 🟢 SEO: 100

Optimize:
- ✅ Lazy loading de imagens
- ✅ Code splitting automático com Vite
- ✅ Tree-shaking de dependências não usadas
- ✅ Compressão de imagens (converter para WebP)

## Acessibilidade

- ✅ Semântica HTML correta
- ✅ ARIA labels em formulários
- ✅ Contraste de cores WCAG AA
- ✅ Navegação por teclado
- ✅ Skip links

## Suporte

Para questões sobre o site ou erros, contacte:
- Email: geral@pmbr.pt
- Telefone: 926 379 395

## Licença

Propriedade da PMBR Remodelações e Serviços Lda. Todos os direitos reservados.

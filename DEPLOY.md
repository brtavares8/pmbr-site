# 🚀 Guia de Deploy - PMBR Remodelações

## Opção 1: Deploy em Vercel (Recomendado - Mais Fácil)

### Passo 1: Criar conta GitHub (se não tiver)
1. Vá para https://github.com/signup
2. Crie uma conta com seu email

### Passo 2: Fazer Push do Código para GitHub
```bash
cd "C:\Users\brtav\OneDrive\Pictures\Nova pasta\pmbr-site"

# Adicionar repositório remoto (substitua USERNAME pelo seu GitHub username)
git remote add origin https://github.com/USERNAME/pmbr-site.git
git branch -M main
git push -u origin main
```

### Passo 3: Deploy em Vercel
1. Vá para https://vercel.com/signup
2. Clique em "Continue with GitHub"
3. Autorize Vercel a acessar suas repos
4. Clique em "Import Project"
5. Selecione o repositório `pmbr-site`
6. Clique em "Deploy"
7. **Pronto!** Seu site está online em um URL como `pmbr-site.vercel.app`

### Passo 4: Configurar Variáveis de Ambiente
1. No dashboard do Vercel, vá para "Settings" → "Environment Variables"
2. Adicione:
   ```
   VITE_FORM_ENDPOINT = https://api.web3forms.com/api/send
   VITE_FORM_ACCESS_KEY = [sua chave do Web3Forms]
   ```
3. Clique em "Redeploy" para aplicar as mudanças

---

## Opção 2: Deploy em Netlify

### Passo 1-2: (Mesmo que Vercel - Push para GitHub)

### Passo 3: Deploy em Netlify
1. Vá para https://netlify.com
2. Clique em "Sign up"
3. Escolha "GitHub"
4. Selecione o repositório `pmbr-site`
5. Clique em "Deploy site"

### Passo 4: Configurar Variáveis
1. No Netlify, vá para "Site settings" → "Build & deploy" → "Environment"
2. Adicione as variáveis `VITE_FORM_ENDPOINT` e `VITE_FORM_ACCESS_KEY`
3. Seu site está online!

---

## Configurar Domínio Próprio

Após deploy, você pode conectar seu domínio (ex: www.pmbr-remodelacoes.pt):

### Em Vercel:
1. Vá para "Settings" → "Domains"
2. Adicione seu domínio
3. Configure o DNS conforme instruções

### Em Netlify:
1. Vá para "Domain settings" → "Custom domains"
2. Adicione seu domínio

---

## Configurar Formulário de Contacto

### Opção A: Web3Forms (Gratuito)
1. Vá para https://web3forms.com
2. Crie conta
3. Crie um novo formulário e copie a "Access Key"
4. Adicione no `.env` do Vercel/Netlify

### Opção B: Formspree (Gratuito)
1. Vá para https://formspree.io
2. Crie conta
3. Crie um novo form
4. Copie o ID do formulário
5. No `.env` do Vercel/Netlify, defina:
   ```
   VITE_FORM_ENDPOINT = https://formspree.io/f/[FORM_ID]
   VITE_FORM_ACCESS_KEY = [sua chave Formspree]
   ```

---

## Testar o Site Localmente Antes de Deploy

```bash
cd "C:\Users\brtav\OneDrive\Pictures\Nova pasta\pmbr-site"

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Ver preview da build
npm run preview
```

---

## 📝 Checklist Antes de Mostrar ao Cliente

- [ ] Testar todas as 5 páginas (Quem Somos, Serviços, Como Trabalhamos, Portefólio, Contactos)
- [ ] Testar formulário de contacto (preenchendo campos)
- [ ] Testar filtros no portefólio
- [ ] Testar navegação no mobile
- [ ] Atualizar dados em `src/lib/constants.ts` se necessário:
  - [ ] Telefones
  - [ ] Email
  - [ ] Morada
  - [ ] NIPC
- [ ] Adicionar imagens reais do portefólio em `src/data/portfolio.ts`
- [ ] Configurar links de redes sociais no footer
- [ ] Configurar formulário (Web3Forms ou Formspree)

---

## Fazer Mudanças Após Deploy

1. Faça as mudanças no código localmente
2. Commit e push para GitHub:
   ```bash
   git add .
   git commit -m "Descrição da mudança"
   git push
   ```
3. Vercel/Netlify **automaticamente** faz redeploy com as mudanças!

---

## Suporte

Se tiver dúvidas:
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Web3Forms: https://web3forms.com/docs

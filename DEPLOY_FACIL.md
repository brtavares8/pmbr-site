# 🚀 Deploy em Vercel - Guia Super Simples (5 minutos)

## Passo 1: Criar Conta GitHub (2 minutos)

1. Abra: **https://github.com/signup**
2. Preencha:
   - Email: `brtavares8@gmail.com` (seu email)
   - Senha: crie uma forte
   - Username: `brtavares` (ou o que preferir)
3. Clique "Create account"
4. Confirme email (abra seu email e clique no link)
5. ✅ Conta GitHub criada!

---

## Passo 2: Criar Repositório GitHub (2 minutos)

1. Abra: **https://github.com/new**
2. Preencha:
   - **Repository name:** `pmbr-site`
   - **Description:** PMBR Remodelações Website
   - **Public** (deixar selecionado)
3. Clique "Create repository"
4. ✅ Repositório criado!

---

## Passo 3: Fazer Upload dos Ficheiros (2 minutos)

Na página do seu novo repositório, você vai ver:

```
…or push an existing repository from the command line
```

Copie exatamente isto e execute no Terminal/PowerShell:

```bash
cd "C:\Users\brtav\OneDrive\Pictures\Nova pasta\pmbr-site"
git remote add origin https://github.com/SEU_USERNAME/pmbr-site.git
git branch -M main
git push -u origin main
```

**Substitua `SEU_USERNAME` pelo seu username do GitHub!**

Se pedir password, é o GitHub:
- Username: seu email ou username
- Password: seu token (veja abaixo se não souber)

✅ Código enviado para GitHub!

---

## Passo 4: Deploy em Vercel (1 minuto)

1. Abra: **https://vercel.com/signup**
2. Clique: **"Continue with GitHub"**
3. Autorize Vercel a acessar suas repos
4. Procure e selecione: **`pmbr-site`**
5. Clique: **"Deploy"**
6. Aguarde ~1-2 minutos
7. ✅ **SEU SITE ESTÁ ONLINE!**

Você vai receber um URL tipo:
```
https://pmbr-site.vercel.app
```

---

## 🎉 Pronto! Seu Site Está Live!

Compartilhe este link com o cliente:
```
https://pmbr-site.vercel.app
```

---

## ❓ Se Não Tiver GitHub Token...

Se pedir "personal access token", siga isto:

1. Abra: https://github.com/settings/tokens
2. Clique: "Generate new token (classic)"
3. Nome: `vercel-deploy`
4. Selecione: `repo` (toda a secção)
5. Clique: "Generate token"
6. **Copie o token** (aparece uma única vez!)
7. Cole quando pedir password no Terminal

---

## 📝 Fazer Mudanças Depois

Se o cliente pedir para mudar algo:

1. Edite o arquivo (ex: `src/lib/constants.ts`)
2. Execute:
   ```bash
   cd "C:\Users\brtav\OneDrive\Pictures\Nova pasta\pmbr-site"
   git add .
   git commit -m "Descrição da mudança"
   git push
   ```
3. Vercel **automaticamente** faz redeploy em ~1 minuto
4. Site atualizado! ✅

---

## 🆘 Problemas Comuns

### "fatal: 'origin' does not appear to be a 'git' repository"
**Solução:** Certifique-se que está na pasta certa:
```bash
cd "C:\Users\brtav\OneDrive\Pictures\Nova pasta\pmbr-site"
```

### "Push rejected"
**Solução:** Certifique-se de que executou:
```bash
git config --global user.email "brtavares8@gmail.com"
git config --global user.name "Bruno Tavares"
```

### Vercel não encontra o repo
**Solução:** Aguarde 1-2 minutos depois de fazer push. GitHub precisa de tempo para atualizar.

---

## 📊 Pronto!

| Passo | Status |
|-------|--------|
| Conta GitHub | ✅ |
| Repositório | ✅ |
| Upload código | ✅ |
| Deploy Vercel | ✅ |
| Site online | ✅ |

**Seu site está online e pronto para o cliente! 🎊**

Qualquer mudança leva 1 minuto e é automática!

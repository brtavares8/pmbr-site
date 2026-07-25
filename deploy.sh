#!/bin/bash

# PMBR Remodelações - Script de Deploy Automático
# Este script faz todo o processo de deploy em Vercel

echo "╔════════════════════════════════════════════════════════════╗"
echo "║      PMBR Remodelações - Deploy Automático em Vercel      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Função de status
status() {
    echo "📝 $1"
}

success() {
    echo "✅ $1"
}

error() {
    echo "❌ $1"
    exit 1
}

# Step 1: Verificar GitHub CLI
status "Step 1: Verificando GitHub CLI..."
if ! command -v gh &> /dev/null; then
    error "GitHub CLI não instalado. Vá para: https://cli.github.com"
fi
success "GitHub CLI instalado"
echo ""

# Step 2: Verificar Login GitHub
status "Step 2: Verificando login no GitHub..."
if ! gh auth status &> /dev/null; then
    status "Abrindo página de login GitHub..."
    gh auth login
    success "Login concluído!"
else
    success "Já está autenticado no GitHub"
fi
echo ""

# Step 3: Criar/Verificar Repositório
status "Step 3: Criando repositório no GitHub..."
REPO_NAME="pmbr-site"

if gh repo view $REPO_NAME &> /dev/null; then
    success "Repositório já existe"
else
    status "Criando novo repositório..."
    gh repo create $REPO_NAME --public --source=. --remote=origin --push
    success "Repositório criado com sucesso!"
fi
echo ""

# Step 4: Fazer Push
status "Step 4: Fazendo push do código..."
git branch -M main
git push -u origin main -f 2>/dev/null || git push -u origin main
success "Push concluído!"
echo ""

# Step 5: Deploy em Vercel
status "Step 5: Abrindo Vercel para Deploy..."
echo ""
echo "📋 Quando Vercel abrir:"
echo "   1. Clique 'Continue with GitHub'"
echo "   2. Procure por 'pmbr-site'"
echo "   3. Clique 'Import'"
echo "   4. Clique 'Deploy'"
echo "   5. Aguarde ~1-2 minutos"
echo ""

# Abrir Vercel (no macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    open "https://vercel.com/new"
else
    # No Linux
    xdg-open "https://vercel.com/new" &>/dev/null || echo "Abra: https://vercel.com/new"
fi

echo "╔════════════════════════════════════════════════════════════╗"
echo "║            ✅ QUASE LÁ! Siga os passos em Vercel         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "Após o deploy:"
echo "  → Copie a URL que Vercel fornece (tipo: pmbr-site.vercel.app)"
echo "  → Envie ao cliente para visualizar"
echo ""
echo "Pronto! 🚀"

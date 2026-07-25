# PMBR Remodelações - Script de Deploy Automático
# Este script faz todo o processo de deploy em Vercel

Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║      PMBR Remodelações - Deploy Automático em Vercel      ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Verificar se está na pasta correta
$projectPath = Get-Location
Write-Host "📍 Localização do Projeto: $projectPath" -ForegroundColor Green
Write-Host ""

# Step 1: Verificar GitHub CLI
Write-Host "Step 1️⃣ : Verificando GitHub CLI..." -ForegroundColor Yellow
$ghVersion = gh --version 2>$null
if ($null -eq $ghVersion) {
    Write-Host "❌ GitHub CLI não instalado" -ForegroundColor Red
    Write-Host "⚠️  Você precisa instalar GitHub CLI primeiro:" -ForegroundColor Yellow
    Write-Host "   Vá para: https://cli.github.com" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Após instalar, execute este script novamente" -ForegroundColor Yellow
    exit
} else {
    Write-Host "✅ GitHub CLI instalado: $ghVersion" -ForegroundColor Green
}
Write-Host ""

# Step 2: Verificar Login GitHub
Write-Host "Step 2️⃣ : Verificando login no GitHub..." -ForegroundColor Yellow
$ghAuth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Não está autenticado no GitHub" -ForegroundColor Red
    Write-Host "📝 Abrindo página de login..." -ForegroundColor Yellow
    gh auth login
    Write-Host "✅ Login concluído!" -ForegroundColor Green
} else {
    Write-Host "✅ Já está autenticado no GitHub" -ForegroundColor Green
}
Write-Host ""

# Step 3: Criar/Verificar Repositório
Write-Host "Step 3️⃣ : Criando repositório no GitHub..." -ForegroundColor Yellow
$repoName = "pmbr-site"
Write-Host "📝 Nome do repositório: $repoName" -ForegroundColor Cyan

try {
    # Verificar se repositório já existe
    $existingRepo = gh repo view brtavares/$repoName 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Repositório já existe" -ForegroundColor Green
    } else {
        Write-Host "📝 Criando novo repositório..." -ForegroundColor Yellow
        gh repo create $repoName --public --source=. --remote=origin --push
        Write-Host "✅ Repositório criado com sucesso!" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Erro ao criar repositório: $_" -ForegroundColor Red
    exit
}
Write-Host ""

# Step 4: Fazer Push do Código
Write-Host "Step 4️⃣ : Fazendo push do código..." -ForegroundColor Yellow
try {
    # Verificar se remote já existe
    $remoteCheck = git remote -v 2>&1 | Select-String "origin"
    if ($null -eq $remoteCheck) {
        Write-Host "📝 Adicionando remote origin..." -ForegroundColor Cyan
        $username = gh api user -q .login
        git remote add origin "https://github.com/$username/$repoName.git"
    }

    Write-Host "📝 Fazendo push para main..." -ForegroundColor Cyan
    git branch -M main
    git push -u origin main -f
    Write-Host "✅ Push concluído com sucesso!" -ForegroundColor Green
} catch {
    Write-Host "❌ Erro ao fazer push: $_" -ForegroundColor Red
    exit
}
Write-Host ""

# Step 5: Deploy em Vercel
Write-Host "Step 5️⃣ : Abrindo Vercel para Deploy..." -ForegroundColor Yellow
Write-Host "📝 Abrindo https://vercel.com/new..." -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Quando Vercel abrir:" -ForegroundColor Yellow
Write-Host "   1. Clique 'Continue with GitHub'" -ForegroundColor Cyan
Write-Host "   2. Procure por 'pmbr-site'" -ForegroundColor Cyan
Write-Host "   3. Clique 'Import'" -ForegroundColor Cyan
Write-Host "   4. Clique 'Deploy'" -ForegroundColor Cyan
Write-Host "   5. Aguarde ~1-2 minutos" -ForegroundColor Cyan
Write-Host ""

# Abrir Vercel
Start-Process "https://vercel.com/new"

Write-Host "⏳ Vercel está a abrir em seu navegador..." -ForegroundColor Yellow
Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║            ✅ QUASE LÁ! Siga os passos em Vercel         ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "Após o deploy:" -ForegroundColor Yellow
Write-Host "  → Copie a URL que Vercel fornece (tipo: pmbr-site.vercel.app)" -ForegroundColor Cyan
Write-Host "  → Envie ao cliente para visualizar" -ForegroundColor Cyan
Write-Host ""
Write-Host "Pronto! 🚀" -ForegroundColor Green

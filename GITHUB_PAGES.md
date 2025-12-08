# 🚀 Guia de Deploy no GitHub Pages

Este guia explica como configurar e usar o GitHub Pages para hospedar o Sistema de Triagem de Emergência.

## 📋 Pré-requisitos

- Ter uma conta no GitHub
- Ter o repositório IAM-AVC no seu GitHub
- Ter permissões de administrador no repositório

## ⚙️ Configuração Inicial (Uma vez apenas)

### Passo 1: Habilitar GitHub Pages

1. Acesse seu repositório no GitHub: `https://github.com/seu-usuario/IAM-AVC`

2. Clique em **Settings** (Configurações) no menu superior

3. No menu lateral esquerdo, clique em **Pages**

4. Em **Build and deployment**, na seção **Source**:
   - Selecione: **GitHub Actions**
   
5. Pronto! A configuração está completa.

### Passo 2: Verificar Permissões do Workflow

1. Ainda em **Settings**, vá em **Actions** → **General**

2. Role até **Workflow permissions**

3. Certifique-se de que está marcado:
   - ✅ **Read and write permissions** ou
   - ✅ **Read repository contents and packages permissions**

4. Marque também:
   - ✅ **Allow GitHub Actions to create and approve pull requests**

5. Clique em **Save**

## 🚀 Como Fazer Deploy

### Deploy Automático

O deploy acontece automaticamente quando você:

1. Faz um `git push` na branch `main`:
   ```bash
   git add .
   git commit -m "Sua mensagem"
   git push origin main
   ```

2. O GitHub Actions detecta a mudança e inicia o workflow

3. Em 1-2 minutos, seu site está atualizado!

### Deploy Manual

Para fazer deploy sem fazer push:

1. Vá na aba **Actions** do repositório

2. Clique em **Deploy to GitHub Pages** na lista de workflows

3. Clique no botão **Run workflow**

4. Selecione a branch `main`

5. Clique em **Run workflow** (botão verde)

## 🔍 Verificar Status do Deploy

### Via Interface do GitHub

1. Acesse a aba **Actions** no repositório

2. Você verá a lista de execuções do workflow

3. Status possíveis:
   - 🟡 **Amarelo (em andamento)**: Deploy em progresso
   - ✅ **Verde (sucesso)**: Deploy concluído com sucesso
   - ❌ **Vermelho (falha)**: Erro no deploy (clique para ver logs)

### Via Badge (Opcional)

Adicione este badge no README para mostrar o status:

```markdown
![Deploy Status](https://github.com/seu-usuario/IAM-AVC/actions/workflows/deploy.yml/badge.svg)
```

## 🌐 Acessar o Site

Após o deploy bem-sucedido, acesse:

```
https://seu-usuario.github.io/IAM-AVC/
```

Substitua `seu-usuario` pelo seu nome de usuário do GitHub.

Exemplo:
```
https://brefire79.github.io/IAM-AVC/
```

## 📝 Estrutura do Workflow

O arquivo `.github/workflows/deploy.yml` contém:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main              # Deploy automático em push para main
  workflow_dispatch:       # Permite deploy manual

permissions:
  contents: read           # Ler conteúdo do repositório
  pages: write             # Escrever no GitHub Pages
  id-token: write          # Token de autenticação

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - Checkout do código
      - Configuração do Pages
      - Upload dos arquivos
      - Deploy para GitHub Pages
```

## ❓ Problemas Comuns

### Site não carrega ou mostra 404

**Solução**:
1. Verifique se o GitHub Pages está habilitado em Settings → Pages
2. Confirme que a fonte está configurada como "GitHub Actions"
3. Aguarde alguns minutos após o primeiro deploy

### Workflow falha com erro de permissão

**Solução**:
1. Vá em Settings → Actions → General
2. Em "Workflow permissions", selecione "Read and write permissions"
3. Clique em Save e execute o workflow novamente

### Mudanças não aparecem no site

**Solução**:
1. Limpe o cache do navegador (Ctrl + Shift + R ou Cmd + Shift + R)
2. Tente acessar em modo anônimo/privado
3. Verifique se o workflow foi executado com sucesso na aba Actions

### Deploy está lento

**Solução**:
- O primeiro deploy pode demorar 5-10 minutos
- Deploys subsequentes levam 1-2 minutos
- Aguarde o workflow completar na aba Actions

## 🔧 Manutenção

### Atualizar a Configuração

Se precisar modificar o workflow:

1. Edite o arquivo `.github/workflows/deploy.yml`
2. Commit e push as mudanças
3. O novo workflow será usado no próximo deploy

### Desabilitar GitHub Pages

Para desabilitar:

1. Vá em Settings → Pages
2. Em Source, selecione "None"
3. Clique em Save

## 📚 Recursos Adicionais

- [Documentação Oficial do GitHub Pages](https://docs.github.com/pages)
- [GitHub Actions para Pages](https://github.com/actions/deploy-pages)
- [Troubleshooting GitHub Pages](https://docs.github.com/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)

## ✅ Checklist de Deploy

Antes de fazer o primeiro deploy, certifique-se de que:

- [ ] GitHub Pages está habilitado (Settings → Pages)
- [ ] Source está configurado como "GitHub Actions"
- [ ] Workflow permissions estão corretas (Settings → Actions)
- [ ] Branch main existe e tem o código atualizado
- [ ] Arquivo `.github/workflows/deploy.yml` existe no repositório
- [ ] Primeiro push na branch main foi feito

---

**🎉 Parabéns!** Seu sistema está pronto para ser acessado online pelo GitHub Pages!

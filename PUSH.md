# 🚀 Guia de Push para GitHub

## Passo 1: Verificar Status

```bash
git status
```

## Passo 2: Adicionar Arquivos Modificados

```bash
# Adicionar todos os arquivos
git add .

# OU adicionar arquivos específicos
git add index.html
git add styles.css
git add script.js
git add utils.js
git add storage.js
```

## Passo 3: Fazer Commit

```bash
git commit -m "fix: Corrigir botões do modal e adicionar função de continuar editando ocorrências"
```

## Passo 4: Fazer Push

```bash
# Se for o primeiro push
git push -u origin main

# Se já existir repositório
git push
```

---

## 🆕 Se for o PRIMEIRO PUSH (Novo Repositório)

### 1. Criar Repositório no GitHub
- Acesse: https://github.com/new
- Nome sugerido: `triagem-emergencia-cbesp`
- Descrição: `Sistema de Triagem de Emergência para PMESP/CBESP`
- Público ou Privado (sua escolha)
- **NÃO** inicialize com README, .gitignore ou license

### 2. Executar Comandos

```bash
# Inicializar repositório local (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "feat: Sistema completo de triagem de emergência v1.0

- Protocolos AVC e IAM implementados
- Sistema de salvamento local (localStorage)
- Gerenciamento de ocorrências (criar, editar, encerrar)
- Interface responsiva e moderna
- Exportação de relatórios"

# Renomear branch para main
git branch -M main

# Adicionar repositório remoto (SUBSTITUA SEU-USUARIO)
git remote add origin https://github.com/SEU-USUARIO/triagem-emergencia-cbesp.git

# Fazer push inicial
git push -u origin main
```

---

## 🔄 PUSH Normal (Atualizações)

```bash
# 1. Verificar mudanças
git status

# 2. Adicionar mudanças
git add .

# 3. Commit com mensagem descritiva
git commit -m "fix: Corrigir funcionalidade dos botões do modal de encerramento"

# 4. Push
git push
```

---

## 📝 Convenções de Commit

Use prefixos para facilitar o entendimento:

- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação (não afeta código)
- `refactor:` Refatoração
- `test:` Testes
- `chore:` Tarefas gerais

### Exemplos:
```bash
git commit -m "feat: Adicionar protocolo de trauma"
git commit -m "fix: Resolver problema de salvamento duplicado"
git commit -m "docs: Atualizar README com novas instruções"
git commit -m "style: Melhorar layout do modal"
```

---

## 🆘 Comandos Úteis

```bash
# Ver histórico de commits
git log --oneline

# Ver diferenças antes de commitar
git diff

# Desfazer último commit (mantém mudanças)
git reset --soft HEAD~1

# Ver repositórios remotos
git remote -v

# Atualizar do GitHub (pull)
git pull origin main

# Criar nova branch
git checkout -b nome-da-branch

# Trocar de branch
git checkout main
```

---

## ⚠️ Problemas Comuns

### Erro: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/SEU-USUARIO/triagem-emergencia-cbesp.git
```

### Erro: "failed to push"
```bash
# Forçar push (cuidado!)
git push -f origin main
```

### Arquivo muito grande
```bash
# Adicionar ao .gitignore e remover do cache
echo "arquivo-grande.zip" >> .gitignore
git rm --cached arquivo-grande.zip
git commit -m "chore: Remover arquivo grande"
```

---

## 🎯 Checklist Final Antes do Push

- [ ] Código testado e funcionando
- [ ] Sem `console.log()` desnecessários
- [ ] README.md atualizado
- [ ] Sem dados sensíveis (senhas, tokens)
- [ ] .gitignore configurado
- [ ] Commit com mensagem descritiva

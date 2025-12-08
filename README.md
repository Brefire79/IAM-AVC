# 🚑 Sistema de Triagem de Emergência - PMESP/CBESP

Sistema web para triagem e registro de ocorrências de emergência médica, desenvolvido para auxiliar socorristas do Corpo de Bombeiros do Estado de São Paulo.

![Status](https://img.shields.io/badge/status-ativo-success)
![Versão](https://img.shields.io/badge/versão-1.0.0-blue)
![Licença](https://img.shields.io/badge/licença-MIT-green)

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Deploy no GitHub Pages](#-deploy-no-github-pages)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Fluxo de Trabalho](#fluxo-de-trabalho)
- [Contribuindo](#contribuindo)
- [Roadmap](#roadmap)
- [Licença](#licença)

## 🎯 Sobre o Projeto

O **Sistema de Triagem de Emergência** foi desenvolvido para otimizar o registro e a avaliação de ocorrências médicas, permitindo que socorristas:

- Registrem dados de ocorrências de forma rápida e organizada
- Avaliem vítimas usando protocolos padronizados (AVC e IAM)
- Salvem ocorrências parcialmente e completem posteriormente
- Gerenciem múltiplas ocorrências simultaneamente
- Exportem relatórios para documentação

## ✨ Funcionalidades

### 📝 Registro de Ocorrências
- **Dados da Ocorrência**: Talão, viatura, socorrista, quilometragem, local
- **Dados da Vítima**: Nome, documento, idade, endereço, contatos
- **Salvamento Parcial**: Salve dados iniciais antes de avaliar
- **Status Dinâmico**: Acompanhe ocorrências em andamento e encerradas

### 🏥 Protocolos de Triagem

#### AVC (Acidente Vascular Cerebral)
- **Teste SAMU**: Sorriso, Abraço, Música
- Avaliação de sintomas complementares
- Cálculo automático de gravidade
- Orientações específicas de atendimento

#### IAM (Infarto Agudo do Miocárdio)
- Avaliação de dor torácica (intensidade)
- Identificação de irradiação
- Sintomas associados
- Priorização automática

### 💾 Gerenciamento de Dados
- **Armazenamento Local**: Dados salvos no navegador (localStorage)
- **Visualização**: Lista completa de ocorrências com filtros visuais
- **Edição**: Complete ocorrências em aberto com KM Base
- **Exclusão**: Remova ocorrências antigas com segurança
- **Exportação**: Gere relatórios em formato texto

### 🔮 Funcionalidades Futuras
- Protocolo de Trauma
- Outras ocorrências (queimaduras, afogamento, etc.)
- Exportação em PDF
- Sincronização em nuvem
- Modo offline completo

## 🛠️ Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos e responsivos
- **JavaScript (Vanilla)**: Lógica e interatividade
- **Font Awesome**: Ícones
- **LocalStorage API**: Armazenamento local

## 🌐 Deploy no GitHub Pages

Este projeto está configurado para deploy automático no GitHub Pages através de GitHub Actions.

### Acesso Online

Acesse o sistema diretamente pelo navegador:
**🔗 [https://brefire79.github.io/IAM-AVC/](https://brefire79.github.io/IAM-AVC/)**

### Configuração do Deploy

O deploy é realizado automaticamente quando há mudanças na branch `main`:

1. **Pré-requisitos**:
   - O repositório deve ter o GitHub Pages habilitado nas configurações
   - As permissões do workflow devem estar configuradas

2. **Configurar GitHub Pages**:
   - Acesse: `Settings` → `Pages` no seu repositório
   - Em **Source**, selecione: `GitHub Actions`
   - O workflow `.github/workflows/deploy.yml` será executado automaticamente

3. **Deploy Manual**:
   - Acesse a aba `Actions` no GitHub
   - Selecione o workflow "Deploy to GitHub Pages"
   - Clique em `Run workflow` para fazer deploy manual

4. **Verificar Deploy**:
   - Após o push na branch `main`, o workflow inicia automaticamente
   - Acompanhe o progresso na aba `Actions`
   - Quando concluído, acesse a URL: `https://seu-usuario.github.io/IAM-AVC/`

### Características do Deploy

- ✅ Deploy automático a cada push na branch `main`
- ✅ Deploy manual disponível via workflow_dispatch
- ✅ Uso de artefatos do GitHub Pages
- ✅ Configuração de permissões adequadas
- ✅ Gerenciamento de concorrência para evitar deploys simultâneos

## 🚀 Como Usar

### Instalação Local

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/iam-avc-triagem.git
cd iam-avc-triagem
```

2. **Abra o arquivo HTML**
```bash
# Simplesmente abra o index.html no navegador
# Ou use um servidor local
python -m http.server 8000
# Acesse: http://localhost:8000
```

### Uso do Sistema

#### 1️⃣ Criar Nova Ocorrência

1. Preencha os **Dados da Ocorrência**:
   - Número do Talão
   - Viatura e Socorrista
   - KM Inicial e KM Local
   - Local da ocorrência

2. Preencha os **Dados da Vítima**:
   - Nome completo
   - Documento (RG/CPF)
   - Endereço residencial
   - Telefones de contato

3. Clique em **"Salvar Dados Iniciais"**
   - Salva com status "EM ANDAMENTO"
   - Permite continuar depois

#### 2️⃣ Avaliar Vítima

1. Escolha o protocolo: **AVC** ou **IAM**

2. Preencha os sintomas observados

3. Clique em **"Avaliar Vítima"**
   - Sistema calcula prioridade
   - Salva avaliação automaticamente
   - Mostra recomendações de ação

#### 3️⃣ Gerenciar Ocorrências

1. Clique em **"Ver Ocorrências Salvas"**

2. Visualize todas as ocorrências:
   - **Badge Verde**: Encerrado
   - **Badge Amarelo**: Em Andamento

3. Ações disponíveis:
   - 👁️ **Visualizar**: Ver detalhes completos
   - 🏁 **Encerrar**: Adicionar KM Base e finalizar
   - 🗑️ **Excluir**: Remover ocorrência

#### 4️⃣ Encerrar Ocorrência

1. Clique em **"Encerrar"** na ocorrência desejada

2. Informe o **KM Base** (obrigatório)

3. Adicione **Observações Finais** (opcional)

4. Clique em **"Encerrar Ocorrência"**

## 📁 Estrutura do Projeto

```
iam-avc-triagem/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica principal
├── utils.js            # Funções utilitárias
├── storage.js          # Gerenciamento de dados
├── README.md           # Documentação
├── .gitignore          # Arquivos ignorados
└── LICENSE             # Licença do projeto
```

## 🔄 Fluxo de Trabalho

```mermaid
graph TD
    A[Iniciar Nova Ocorrência] --> B[Preencher Dados]
    B --> C{Salvar Dados Iniciais}
    C --> D[Status: EM ANDAMENTO]
    D --> E[Avaliar Vítima]
    E --> F[Registrar Avaliação]
    F --> G[Transportar Vítima]
    G --> H[Retornar à Base]
    H --> I[Encerrar Ocorrência]
    I --> J{Informar KM Base}
    J --> K[Status: ENCERRADO]
    K --> L[Exportar Relatório]
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga estes passos:

1. **Fork** o projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. **Commit** suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. **Push** para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um **Pull Request**

### Padrões de Código

- Use nomes descritivos para variáveis e funções
- Comente código complexo
- Mantenha funções pequenas e focadas
- Teste todas as mudanças

## 🗺️ Roadmap

### Versão 1.1 (Próxima)
- [ ] Protocolo de Trauma
- [ ] Protocolo de Queimaduras
- [ ] Protocolo de Afogamento
- [ ] Busca e filtros avançados

### Versão 2.0 (Futura)
- [ ] Exportação em PDF profissional
- [ ] Backup e restauração de dados
- [ ] Modo escuro
- [ ] Impressão de relatórios
- [ ] Assinatura digital
- [ ] QR Code para compartilhamento

### Versão 3.0 (Planejada)
- [ ] Sincronização em nuvem
- [ ] App mobile (PWA)
- [ ] Geolocalização automática
- [ ] Fotos e anexos
- [ ] Dashboard de estatísticas
- [ ] Integração com sistemas hospitalares

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Autores

- **Breno Luis** - *Desenvolvimento Inicial* - [GitHub](https://github.com/seu-usuario)

## 🙏 Agradecimentos

- Corpo de Bombeiros do Estado de São Paulo
- Polícia Militar do Estado de São Paulo
- Comunidade de desenvolvedores open source

## 📞 Contato

Para dúvidas ou sugestões:
- **Email**: contato@exemplo.com
- **Issues**: [GitHub Issues](https://github.com/seu-usuario/iam-avc-triagem/issues)

---

**⚠️ Aviso Legal**: Este sistema é uma ferramenta auxiliar e não substitui treinamento médico adequado ou protocolos oficiais. Sempre siga os procedimentos estabelecidos pela sua corporação.

**🚑 Desenvolvido com ❤️ para salvar vidas**

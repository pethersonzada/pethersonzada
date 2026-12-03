<p align="center">
  <img src="./assets/profile-banner-clean-v3.svg" width="720" alt="Petherson: desenvolvedor Full Stack" />
</p>

# Miguel Petherson

Graduando em Análise e Desenvolvimento de Sistemas em Pernambuco, com foco em desenvolvimento Full Stack web e mobile, APIs robustas e automação de processos operacionais. Desenvolvo soluções para logística, transporte, gestão operacional e integridade de dados.

Busco oportunidades de estágio e desenvolvimento Full Stack júnior.

[Portfólio](https://petherson-dev.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/pethersonzada/) · [E-mail](mailto:pethersonzada@gmail.com)

## Projetos em destaque

### BeVans | Gestão de transporte estudantil

Ecossistema para organizar o transporte escolar e universitário, conectando motoristas e passageiros à gestão de turmas, presenças, embarques e itinerários.

- **Arquitetura e decisões técnicas:** aplicativo mobile, API REST, painel web e agente de suporte com recuperação de informações de uma base de perguntas frequentes (RAG). Otimização de itinerários com Google OR-Tools, acompanhamento de viagens em tempo real via SSE e autenticação Firebase. O backend centraliza as regras de negócio e utiliza controle de concorrência e idempotência para preservar a consistência das operações.
- **Stack:** TypeScript, React Native, Expo, Next.js, Java, Spring Boot, PostgreSQL, Firebase, Mapbox e Python.
- **Estado atual:** projeto acadêmico em evolução operacional, com cadastro público fechado e validação de GPS e fluxos em campo ainda pendente.

**Código:** [Aplicativo mobile](https://github.com/pethersonzada/bevans-frontend) · [API](https://github.com/pethersonzada/bevans-backend) · [WebApp](https://github.com/pethersonzada/bevans-webapp) · [Agente](https://github.com/pethersonzada/bevans-agente)

### RM Control | Gestão operacional e divergências logísticas

Sistema para organizar ocorrências no recebimento de mercadorias, acompanhar divergências, conferir inventário e consolidar informações operacionais.

- **Arquitetura e decisões técnicas:** parser de chamados e importação de arquivos Excel (`.xlsx`) originais, com validação estrutural, prévia de inconsistências e gravação transacional. Controle de permissões por perfil e loja, trilha de auditoria e separação entre ambientes demonstrativo e operacional.
- **Stack:** React, Python, FastAPI, PostgreSQL, SQLAlchemy, openpyxl e Firebase.
- **Estado atual:** versão demonstrativa isolada, com dados fictícios e testes documentados; ambiente autenticado separado, com fluxos operacionais em evolução.

**Código:** [Frontend](https://github.com/pethersonzada/rm-control-frontend) · [Backend](https://github.com/pethersonzada/rm-control-backend)

### DevProof | Evidências técnicas a partir de repositórios

Plataforma que organiza informações de repositórios públicos do GitHub para transformar projetos de software em evidências técnicas rastreáveis e materiais de apresentação profissional.

- **Arquitetura e decisões técnicas:** integração com a API REST do GitHub no servidor e análise automatizada de manifestos de dependências, arquivos de testes, workflows de CI/CD, documentação e infraestrutura. Um motor determinístico organiza os resultados em análises e evidências técnicas verificáveis, com links vinculados ao commit analisado, sem executar código dos repositórios.
- **Stack:** TypeScript, Next.js, React, GitHub REST API e Playwright.
- **Estado atual:** MVP com análise de repositórios públicos, editor de currículo e testes automatizados. A análise identifica sinais técnicos, sem comprovar execução dos testes analisados, autoria individual ou nível de experiência.

**Código:** [Repositório do DevProof](https://github.com/pethersonzada/devproof)

### Face Recognition Studio | Registro de presença por visão computacional

Aplicação desktop experimental para registro supervisionado de presença, com cadastro de participantes, reconhecimento facial opcional e alternativa de registro manual.

- **Arquitetura e decisões técnicas:** processamento local de descritores biométricos em Python e OpenCV, com método LBPH e armazenamento em SQLite, sem copiar ou salvar fotografias. Exportação de relatórios em CSV e Excel e empacotamento de executável portátil para Windows x64 via GitHub Actions.
- **Stack:** Python, OpenCV, Tkinter, SQLite e GitHub Actions.
- **Estado atual:** aplicação experimental para uso supervisionado, com biometria opcional e local, executável não assinado e sem homologação em campo.

**Código:** [Aplicação desktop](https://github.com/pethersonzada/face-recognition-desktop)

## Stack principal

- **Principal (web e mobile):** TypeScript, Next.js, React, React Native, Expo e Tailwind CSS.
- **Backend e dados:** Java, Spring Boot, Python, FastAPI, PostgreSQL e APIs REST.
- **Infraestrutura e qualidade:** Docker, GitHub Actions (CI/CD), Firebase e Linux.

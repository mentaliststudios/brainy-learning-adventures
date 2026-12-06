# Plano mestre — Brainy

## 1. Objetivo desta entrega

Construir uma demonstração navegável da plataforma Brainy para crianças de 4 a 11 anos (Infantil 4 ao 5º ano). A demonstração deve comunicar a experiência de aprendizagem multinível: cada aluno avança no próprio ritmo, com livros, lições e atividades sequenciais, enquanto participa de aulas com professor e colegas.

Esta fase é um protótipo de apresentação. Deve priorizar fluxos demonstráveis, dados fictícios e experiência visual; não é um sistema pronto para operação real.

## 2. Princípios do projeto

- Aproveitar e evoluir o código já existente no repositório, evitando reconstrução desnecessária.
- Trabalhar em branches e pull requests pequenos. O responsável pelo projeto revisa e faz o merge; o desenvolvimento seguinte começa após o merge.
- Interface em português para responsáveis, professores e administração.
- Para crianças: pouco texto, ícones claros, alvos grandes e palavras em inglês quando fizer sentido pedagógico.
- Identidade visual infantil, alegre e organizada, com uso equilibrado das cores e animações.
- Tablet em modo paisagem como referência principal, com adaptação para celular e computador.
- Usar dados e perfis demonstrativos, sem depender de backend de produção.

## 3. Visão funcional

### Experiência do aluno
- Cada aluno possui livro atual, nível e progresso próprios, permitindo uma turma com alunos em diferentes níveis.
- Livros contêm lições em sequência; ao concluir o conjunto, o aluno pode avançar ao próximo livro.
- A lição pode combinar áudio, vídeo, flashcards, associação, fala, quiz e outras atividades.
- A aula equilibra o uso do tablet com interação com professor, colegas e atividades fora da tela.
- O aluno visualiza livro atual, lições concluídas, sequência, estrelas/conquistas, tempo de aprendizagem e próxima meta.

### Regras de conclusão e progresso
- Áudios e vídeos não devem permitir pular diretamente para trechos futuros.
- A etapa seguinte só é liberada quando a mídia termina e a atividade é concluída.
- Sair da tela da atividade deve pausar a reprodução.
- Quizzes e jogos exigem conclusão; erros oferecem orientação e nova tentativa.
- As lições seguem a ordem definida, com possibilidade de liberação manual pelo professor.
- A demonstração deve representar tentativas, reproduções e tempo de atividade.

### Responsáveis
- Acesso à visão geral do progresso, livros, conquistas e rotina de aprendizagem do aluno.
- O acesso de responsável e aluno faz parte da experiência demonstrativa do mesmo aplicativo.

### Professor
- Visão da turma e dos alunos, com níveis e progressos individuais.
- Acompanhamento de atividades e possibilidade demonstrativa de liberar uma lição.

### Administração
- Cadastro demonstrativo de alunos, turmas, professores e responsáveis.
- Criação e edição de livros, lições e etapas.
- Inclusão de mídias e configuração de atividades.
- Visão de relatórios e progresso.

### Acesso
- Não haverá cadastro público de alunos.
- A entrada de professor e administrador deve existir de forma discreta como “acesso da equipe”.
- Contas e credenciais nesta fase são fictícias e servem apenas para demonstração.

## 4. Diagnóstico inicial do repositório

Repositório: `mentaliststudios/brainy-learning-adventures`

A base existente foi criada com Lovable e deve ser aproveitada. A inspeção inicial identificou:
- React 19, TypeScript, Vite, TanStack Start/Router, Tailwind CSS, shadcn/ui, Framer Motion e Vitest.
- Organização principal em `src/routes`, `src/components/brainy` e `src/lib/brainy`.
- Fluxos e componentes já existentes para aluno, responsável, professor e administração.
- Estruturas para livros, lições, etapas, player, progresso, estrelas/conquistas e editor administrativo.
- Dados demonstrativos com persistência local e exportação CSV.

Ainda precisam ser verificados por execução: build, lint e testes; jornada completa do aluno; regras anti-pulo; persistência; limites e tratamento de mídias; responsividade; consistência visual.

## 5. Roadmap de implementação

Cada entrega será aberta em uma pull request separada. A próxima etapa só começa depois do merge da PR anterior.

| PR | Entrega | Objetivo |
|---|---|---|
| #00 | Plano mestre e diagnóstico | Registrar escopo, princípios, diagnóstico e roadmap |
| #01 | Verificação técnica da base | Executar build, lint e testes; corrigir bloqueadores mínimos |
| #02 | Refinamento visual Brainy | Harmonizar cores, tipografia, espaçamentos e componentes |
| #03 | Entrada e perfis demo | Organizar acesso e seleção dos perfis demonstrativos |
| #04 | Jornada principal do aluno | Consolidar livros, lições, sequência e navegação |
| #05 | Player e etapas | Validar e aprimorar os tipos de atividade e reprodução |
| #06 | Anti-pulo e progresso | Garantir regras de conclusão e registro demonstrativo |
| #07 | Conteúdo e editor administrativo | Aprimorar criação e edição de livros, lições e etapas |
| #08 | Área dos responsáveis | Apresentar progresso e conquistas de forma clara |
| #09 | Área do professor | Apresentar turma, alunos e acompanhamento individual |
| #10 | Painel e relatórios administrativos | Consolidar visão geral e relatórios da demonstração |
| #11 | Responsividade e tablet | Ajustar experiência em tablet paisagem, celular e desktop |
| #12 | Roteiro de demonstração e acabamento | Preparar fluxo de apresentação e corrigir inconsistências finais |

## 6. Critérios gerais de pronto

- A demonstração pode ser percorrida sem depender de serviços externos ou dados reais.
- Os principais perfis e jornadas são acessíveis e compreensíveis.
- O fluxo de aprendizagem comunica claramente sequência, conclusão e progresso individual.
- Os controles de reprodução e conclusão funcionam de forma consistente na demonstração.
- A interface mantém identidade visual coerente e é utilizável em tablet, celular e computador.
- Build, lint e testes disponíveis são executados; eventuais limitações ficam documentadas.
- Cada PR informa escopo, arquivos relevantes, validações realizadas e limitações conhecidas.

## 7. Fora do escopo desta fase

- Backend de produção e banco de dados definitivo.
- Autenticação, autorização e gestão de credenciais reais.
- Hospedagem e distribuição de mídia em escala.
- Pagamentos, assinaturas e integrações comerciais.
- Publicação em lojas de aplicativos ou implantação operacional.
- Infraestrutura escalável e implementação integral de requisitos de produção, segurança e conformidade.

Esses temas poderão ser planejados em uma fase posterior, após a validação da demonstração.

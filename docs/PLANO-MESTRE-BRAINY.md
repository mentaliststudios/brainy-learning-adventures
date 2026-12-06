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

A validação técnica agora é executada automaticamente pelo GitHub Actions em cada pull request para `main`. As verificações de ESLint, Vitest e build de produção passaram nas entregas integradas. Também foram adicionados testes para progressão sequencial, validação de conteúdo, reprodução/pausa de vídeo e gerenciamento de membros de turma.

A revisão de código cobriu a jornada do aluno, o player e suas regras de conclusão, o editor administrativo, as áreas de responsáveis e professor, os relatórios e os ajustes responsivos. A conferência visual final deve ser realizada no navegador em tablet paisagem e celular, seguindo `docs/ROTEIRO-DEMO-BRAINY.md`.

## 5. Roadmap de implementação

Cada entrega será aberta em uma pull request separada. A próxima etapa só começa depois do merge da PR anterior.

| PR no GitHub | Entrega | Objetivo | Situação |
|---|---|---|---|
| #1 | Plano mestre e diagnóstico | Registrar escopo, princípios, diagnóstico e roadmap | Integrada |
| #2 | Verificação técnica da base | Configurar ESLint, testes e build automáticos | Integrada |
| #3 | Refinamento visual Brainy | Harmonizar navegação, foco, movimento reduzido e componentes | Integrada |
| #4 | Entrada e perfis demo | Organizar acesso e seleção dos perfis demonstrativos | Integrada |
| #5 | Jornada principal do aluno | Facilitar a retomada da próxima lição e validar progressão | Integrada |
| #6 | Player e etapas | Corrigir reprodução de vídeo e gravações interrompidas | Integrada |
| #7 | Anti-pulo e progresso | Proteger conclusão única e pausa ao sair da atividade | Integrada |
| #8 | Conteúdo e editor administrativo | Validar etapas e ampliar o editor de quizzes | Integrada |
| #9 | Área dos responsáveis | Aprimorar progresso, recados e revisão em casa | Integrada |
| #10 | Área do professor | Aprimorar acompanhamento multinível e gerenciamento de turmas | Integrada |
| #11 | Painel e relatórios administrativos | Consolidar indicadores, visão por turma e CSV | Integrada |
| #12 | Responsividade e tablet | Ajustar experiência em tablet paisagem, celular e desktop | Integrada |
| #13 | Roteiro e acabamento final | Documentar apresentação e corrigir estados de navegação | Integrada |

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


## 8. Status final da demonstração

A fase de protótipo para apresentação está concluída e integrada à branch `main`.

- 13 entregas principais integradas por pull request.
- ESLint, testes automatizados e build de produção executados com sucesso no GitHub Actions após a integração final.
- Acessos fictícios, alternância de perfis e restauração dos dados de exemplo documentados no README.
- Roteiro de apresentação disponível em `docs/ROTEIRO-DEMO-BRAINY.md`.

**Próxima validação recomendada:** percorrer o roteiro em um navegador real, em tablet paisagem e celular, conferindo som, microfone, navegação e legibilidade. A validação visual manual complementa os testes automatizados.

A conclusão desta fase significa que a demonstração está preparada para apresentação guiada. Não significa que o produto esteja pronto para uso escolar em produção; os limites da fase continuam descritos na seção anterior.

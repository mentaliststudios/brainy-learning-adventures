# Brainy — demonstração da plataforma de aprendizagem

A Brainy é um programa bilíngue para crianças de 4 a 11 anos. Esta versão é um **protótipo navegável para apresentações**, com dados fictícios e persistência local no navegador. Ela demonstra como alunos de níveis diferentes podem aprender no próprio ritmo, mesmo dentro da mesma turma.

## Começar a demonstração

### Acessos de exemplo

| Perfil | Usuário | Senha |
|---|---|---|
| Aluno — Lucas | `lucas.1` | `bry1000` |
| Responsável — Fernanda | `fernanda` | `brainy123` |
| Professor — Mariana | `mariana` | `brainy123` |
| Administrador | `admin` | `admin123` |

Na tela inicial, escolha o perfil e informe os dados. Depois de entrar, o botão **Modo demonstração**, no canto inferior esquerdo, permite alternar rapidamente entre os quatro perfis.

O menu de demonstração também tem a opção **Restaurar dados de exemplo**. Use-a antes de uma apresentação para recuperar os alunos, livros e progressos originais. A sessão atual é mantida.

## Roteiro rápido

1. **Aluno:** entre como Lucas, continue a próxima lição, percorra as atividades e veja o progresso do livro.
2. **Responsável:** troque para Fernanda, selecione um dos filhos, confira conquistas, recados e lições que podem ser revistas sem alterar o progresso.
3. **Professor:** troque para Mariana, abra a Turma Sunflower, veja os alunos em livros diferentes, registre presença, libere uma lição e envie um recado.
4. **Administrador:** abra a biblioteca, edite livros e lições, faça a prévia de uma atividade, consulte alunos e turmas e exporte os relatórios em CSV.

O roteiro completo está em [docs/ROTEIRO-DEMO-BRAINY.md](docs/ROTEIRO-DEMO-BRAINY.md).

## O que a demonstração apresenta

- Livros e lições sequenciais, com progresso individual por aluno.
- Atividades de áudio, flashcards, associação, fala, quiz e vídeo.
- Bloqueio de avanço até a conclusão da etapa, pausa ao sair da atividade e liberação manual pelo professor.
- Estrelas, metas, sequência de estudos e conquistas.
- Área de responsáveis com acompanhamento e modo de revisão.
- Área do professor com turmas, presença, histórico, gravações e recados.
- Área administrativa para livros, lições, etapas, alunos, responsáveis, turmas, professores e relatórios.
- Alternância de perfis e restauração dos dados de apresentação.

## Desenvolvimento local

Requisitos: [Bun](https://bun.sh/) e Node.js compatível com Vite 8.

```bash
git clone https://github.com/mentaliststudios/brainy-learning-adventures.git
cd brainy-learning-adventures
bun install --frozen-lockfile
bun run dev
```

Comandos disponíveis:

| Comando | Finalidade |
|---|---|
| `bun run dev` | Inicia o servidor local |
| `bun run lint` | Executa ESLint |
| `bun run test` | Executa os testes automatizados |
| `bun run build` | Gera a build de produção |
| `bun run preview` | Visualiza localmente a build |

O GitHub Actions executa lint, testes e build em cada pull request para `main`.

## Organização do código

- `src/routes`: páginas e navegação por perfil.
- `src/components/brainy`: identidade visual, player, etapas e áreas dos perfis.
- `src/lib/brainy`: modelos, dados de exemplo, progresso, validação e serviços.
- `src/test`: testes automatizados.
- `docs`: plano mestre e roteiro de apresentação.

A camada de dados fica concentrada em `src/lib/brainy/store.ts` e `src/lib/brainy/services.ts`, facilitando uma futura substituição por backend.

## Limites importantes

Esta versão é apenas para demonstração:

- Os usuários e senhas são fictícios; a autenticação e as permissões são simuladas no cliente.
- Os dados ficam no `localStorage` do navegador. Não há sincronização entre dispositivos ou usuários.
- Áudios, vídeos, imagens e gravações são demonstrativos e ficam no navegador; não há armazenamento remoto.
- Arquivos de mídia enviados pelo editor têm limite de 2 MB por arquivo e orçamento estimado para o armazenamento local.
- A sala ao vivo do professor usa indicadores simulados.
- Não usar dados pessoais ou conteúdo real de alunos nesta versão.

Backend, autenticação real, armazenamento remoto de mídia, implantação operacional e requisitos de produção ficam para uma fase futura.

## Documentação

- [Plano mestre da Brainy](docs/PLANO-MESTRE-BRAINY.md)
- [Roteiro de demonstração](docs/ROTEIRO-DEMO-BRAINY.md)

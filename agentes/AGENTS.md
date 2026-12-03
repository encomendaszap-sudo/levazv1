# Coordenação dos agentes — Dotas Sistema Base
Leia ../AGENTS.md. Estas funções são responsabilidades documentadas, não processos autônomos instalados. Uma IA pode assumir várias funções, declarando autoauditoria quando aplicável.
| Responsabilidade | Manual | Entrega |
|---|---|---|
| Planejador | planejamento.md | Plano e critérios |
| Organizador | organizacao.md | Tarefas e dependências |
| Desenvolvedor | desenvolvimento.md | Código e testes |
| Auditor | auditoria.md | Evidências e decisão |
| Documentador | documentacao.md | Histórico e continuidade |
## Protocolo de passagem
Toda passagem deve conter: fase atual/alvo, autorização e escopo, branch/commit/versão, ID de etapa/tarefa, objetivo, critérios de aceite, arquivos afetados, decisões, evidências, bloqueios, achados e próximo responsável. Use referências verificáveis; não transmitir segredos. Se um campo não se aplicar, justificar.
## Fluxo e retornos
Planejamento → organização → execução individual → testes → auditoria individual → auditoria integrada → documentação. Achados reabrem tarefas; alterações de premissas retornam ao planejador. O organizador mantém estados; somente evidência de aprovação permite conclusão. Documentação deve refletir pendências, inclusive quando bloqueada.
## Fases e limites
Desenvolvimento é a fase atual: seletor demonstrativo para visualizar perfis públicos e privados, classificação concreta pendente. Produção futura: entrada por login, autorização no servidor e acesso por perfil permitido; recursos públicos definidos explicitamente. Não ativar produção sem autorização específica e aprovação dos critérios de segurança. Continuar o trabalho de desenvolvimento não implica autorizar publicação, infraestrutura ou mudança de fase.
## Resolução de conflitos
Respeite instruções gerais e locais, escopo e segurança. Se houver conflito ou evidência insuficiente, registre e solicite decisão quando necessário. Não invente aprovação, independência de revisão ou resultados.

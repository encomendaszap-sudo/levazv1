# Levaz Core — contrato normativo v1

Este documento rege todo desenvolvimento futuro do cliente e servidor. O protótipo atual ainda não implementa a sincronização completa. Não conectar os módulos diretamente ao banco nem publicar credenciais administrativas no cliente.

## Arquitetura
UI → serviço de domínio → comando → outbox durável → transporte → validação do servidor → evento confirmado + projeção → pull → projeção local.
Consultas leem projeções; comandos propõem mudanças. O servidor é autoridade sobre operações compartilhadas. O cliente offline apresenta mudanças provisórias explicitamente. Nenhum evento recebido é automaticamente autorizado.

## Identidade e autenticação
installationId UUID persistente por instalação; userId e tenantId emitidos pelo servidor. Rascunhos anônimos permanecem locais; vinculação explícita e validada após login. Nunca reenviar fila de uma conta sob outra identidade. Login inicial, renovação e revogação exigem conexão. Credenciais e tokens usam canal HTTPS separado, jamais outbox ou log de eventos. Sessão offline limitada por autorização previamente concedida e prazo; servidor revalida cada comando. Não prometer revogação instantânea offline. Logout isola filas pendentes.

## Envelope v1
protocolVersion, eventId (UUID idempotente do comando), installationId, userId, tenantId, module, action, entityId, expectedVersion (inteiro não negativo; null somente quando contrato da ação permitir), occurredAt (informativo), payload JSON. Validar esquema e limites por ação. Retransmitir o mesmo ID e conteúdo; não gerar novo ID a cada tentativa. O servidor deriva identidade da sessão, não confia nos IDs declarados. Eventos confirmados têm ID próprio, commandId, versão de entidade, sequência/cursor do servidor e horário de confirmação.

## Contrato HTTP proposto (a implementar)
- GET /api/core/health: protocolVersions, serverId lógico, status.
- POST /api/core/push: lote limitado de comandos autenticados; resposta individual accepted, duplicate, conflict, rejected ou retryable, com commandId e versão/eventos confirmados quando aplicável. Duplicate devolve resultado original; mesmo ID com conteúdo diferente é rejeitado.
- GET /api/core/pull?cursor=...: eventos autorizados, cursor opaco, hasMore; snapshot consistente para bootstrap ou cursor expirado.
- POST /api/auth/login e renovação: canal separado, nunca replicar senha.
- Fotos/anexos: upload separado, hash e referência; não declarar evidência confirmada antes de recebimento e validação.

## Persistência e sincronização
IndexedDB local: instalação, sessões autorizadas, outbox, eventos recebidos, projeções e cursor separados por conta/empresa. Transação local grava comando e mudança provisória antes de informar sucesso. Reinício preserva fila. Envio em ordem causal por entidade, dependências explícitas quando necessário, retry exponencial com jitter e limite de lote. Timeout não significa rejeição. Pull após push e reconexão, polling como base; WebSocket opcional apenas sinaliza atualização. Aplicar eventos e cursor em uma transação. Não apagar comando antes de persistir confirmação. Conflitos e rejeições ficam visíveis para resolução; não reexecutar cegamente. Estado visual: local pendente, confirmado, conflito, rejeitado. Não depender apenas de navigator.onLine. Não prometer execução em segundo plano em todos os navegadores.

## Servidor e adaptadores
Contrato de armazenamento: transação atômica, leitura de versão, unicidade de comando por tenant, append de eventos, atualização de projeções, resultado idempotente e leitura incremental autorizada. Validar regras e expectedVersion na mesma transação; concorrência não pode criar dois responsáveis. SQLite inicial; MySQL/PostgreSQL ou outro adaptador somente se preservar essas garantias. Migração preserva IDs, versões, resultados de comandos e histórico; não basta trocar driver. JSON simples não é adaptador de produção sem garantias equivalentes. Banco não é API pública. Não sincronizar tabelas por sobrescrita.

## Domínio
Pedidos, trechos, custódia, centrais, rotas, lojas, carrinho, financeiro, usuários, permissões e configurações passam pelo Core. Transferência encerra responsabilidade anterior e atribui nova em transação única; lote exige política explícita de atomicidade. Entrega e pagamento são independentes. Cancelamento não apaga custódia. Eventos financeiros não duplicam cobrança. GPS de alta frequência usa canal de telemetria limitado, não fila infinita de eventos de negócio. Permissões, dinheiro e custódia não usam last-write-wins. Comandos conflitantes preservam evidência e vão para conferência.

## Domínio de hospedagem
Configuração de endpoint separada do domínio de negócio. HTTPS e lista de origens confiáveis; validar serverId e compatibilidade antes de enviar fila. Failover apenas para mesma autoridade lógica e histórico consistente. Mudança de origem web não transfere IndexedDB automaticamente: prever exportação/importação segura ou origem estável. Não enviar tokens a endpoint arbitrário.

## Critérios de aceitação antes de produção
Testar offline/reinício/reconexão, duplicação, timeout após commit, concorrência entre motoristas, ordem causal, falha de armazenamento, conflito de versão, isolamento de empresas, troca de conta, revogação, cursor expirado, migração de banco e domínio, recuperação de backup. Testar em navegador e servidor real. O HTML e server.js continuam arquivos principais; service worker auxiliar poderá ser necessário para abertura offline. Não considerar o Core operacional até implementar e validar esses requisitos.

## Ordem de implementação
Identidade local → adaptadores → IndexedDB → motor de eventos → outbox → push/pull → conflitos → conexão → autenticação e permissões → integração dos módulos → adaptador servidor e testes. O servidor legado não é ainda compatível com este contrato.

## Auditoria estrutural v1.0.56
As 14 fundações planejadas existem, mas não constituem um runtime operacional. Revisão estática e testes simulados corrigiram comparação de duplicidades por JSON canônico, vínculo entre sessão/fila/sincronizador e fechamento de abertura IndexedDB bloqueada. Não houve teste nativo de IndexedDB nem execução da migração SQLite nesta auditoria.

### Próxima sequência obrigatória
1. Testes reais de adaptadores e migrações, incluindo reinício e falhas.
2. Identidade IndexedDB atômica, isolamento de projeções por usuário autorizado e servidor lógico, bloqueio entre abas e cancelamento de ciclos no logout.
3. Autenticação real, concessões offline verificáveis, expiração e revogação; nunca usar token administrativo no cliente.
4. Implementar push/pull autenticados com deduplicação e validação transacional, cursor e confirmações coerentes, limites de lote e recuperação de snapshot.
5. Redutores e regras de domínio, projeções provisórias e resolução de conflitos; integrar primeiro um fluxo piloto de pedidos.
6. Agendamento de sincronização e abertura offline (service worker), testes ponta a ponta, depois demais módulos.

As rotas Core do servidor permanecem bloqueadas até existirem autenticação e handlers seguros. Não ativar comunicação oficial nem migrar pedidos simulados automaticamente. A verificação de identidade no gateway não cancela requisições já iniciadas. O isolamento atual de eventos por empresa não é suficiente para permissões distintas entre usuários da mesma empresa.


## Identidade e perfis (v1.0.253)
Usuário é entidade de autenticação única, independente dos perfis. Cadastro de usuário cria perfil Cliente automaticamente. Uma identidade pode vincular múltiplos perfis: Cliente, Motorista, Lojista, Transportadora, Atendente, Afiliado e Administrador. Cada perfil tem dados e interface próprios. Modelo proposto: users, user_profiles (user_id, tipo, situação), tabelas específicas por perfil. Autorização deve ser validada no servidor; perfis privilegiados não podem ser concedidos pelo próprio usuário. Transportadora tem interface demonstrativa própria. Autenticação real e persistência de vínculos ainda não implementadas; seleção atual é demonstração.

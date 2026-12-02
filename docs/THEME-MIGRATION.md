# LEVAZ.THEME — Plano de migração
Base: v1.0.218. Início: 2026-12-01.
Objetivo: modo claro padrão, escuro e automático, sem alterar regras de pedidos ou GPS.

## Etapas
- [x] Auditoria inicial: cores literais, 154 ocorrências de classes de cores Tailwind, tokens existentes, Canvas e tiles.
- [x] 1. Fundação: tokens semânticos, controlador de preferência persistente, integração inicial sem mudar a aparência de produção.
- [ ] 2. Interface: login, cadastro, perfil, pedidos, ganhos, menus, diálogos, estados vazios e formulários; seletor de aparência.
- [ ] 3. Mapa: tiles por tema, cache segregado, Canvas, marcadores, controles, rotas e GPS; preservar geometria e câmera.
- [ ] 4. Validação: contraste WCAG AA, telas pequenas, ambos os temas, mudança instantânea, persistência, GPS, pedidos e navegação. Ativar claro como padrão após aprovação visual.

## Guia para desenvolvedores e IAs
Usar tokens semânticos em CSS e Canvas; evitar cores literais em superfícies e textos. Manter cores de marca e de operação separadas. Não usar inversão global de imagens ou mapas. Não modificar regras de negócio durante migração visual. Cada etapa deve ter commit isolado, versão quando publicada, teste e registro de pendências. Não marcar teste como concluído sem evidência.
Paleta proposta: fundo claro #f1f5f9, superfície #ffffff, texto #0f172a, secundário #475569; fundo escuro #080f1e, superfície #1e293b, texto #f8fafc, secundário #94a3b8. Marca azul; coleta azul, entrega verde, troca âmbar. Validar contraste de texto sobre cores de operação.
Preferência local: light/dark/system; seguir mudanças do sistema somente em system. Durante migração manter aparência escura existente até validação.
## Registro
2026-12-01: auditoria e plano registrados. Nenhuma validação visual em dispositivo realizada.

2026-12-01 — v1.0.235 (base encontrada v1.0.234): theme.css e theme.js integrados; seletor experimental em Configurações rápidas; painel usa tokens. Fundação implementada, teste em navegador pendente. Demais telas e mapa ainda não migrados.

2026-12-01 — v1.0.236: etapa 2A, estilos claros para seleção de perfil, cartões de acesso, ativação do motorista, veículos, configurações rápidas e janela de aparência. Demais diálogos mantidos escuros até migração específica para evitar contraste incorreto. Testes visuais pendentes; mapa e regras operacionais intactos.

2026-12-01 — v1.0.237: etapa 2B, perfil e edição, ganhos, lista e seleção múltipla de pedidos do motorista, menu e veículos adaptados por CSS temático. Formulários de cliente, acompanhamento, administração e mapa pendentes. Sem teste visual ou de publicação.

2026-12-01 — v1.0.238: etapa 2C, escopo de tema para fluxo de pedido, lista do cliente e acompanhamento; tokens aplicados a campos, cartões, painel de rastreio e componentes administrativos. Revisão de classes utilitárias, Pix, demais diálogos e contraste ainda pendente. Mapa/GPS não alterados. Sem teste visual.

2026-12-01 — v1.0.239: etapa 2D, estilos Pix, busca de destinos, campos de endereço, filtros e utilitários neutros em áreas migradas. Revisão residual de classes e contraste depende de teste visual; etapa 3 (mapa/GPS) próxima. Sem mudanças funcionais ou validação de publicação.

2026-12-01 — v1.0.240: etapa 3A, CARTO light_all/dark_all por tema, fallback OSM, cache de tiles e buffer segregados, paleta de fundo e rota de navegação, controles e painel inferior claros. Geometria e câmera preservadas. Revisar atribuição, marcadores, ofertas, contraste e disponibilidade de tiles em teste real.

2026-12-01 — Correção de publicação: workflow Pages inclui theme.css e theme.js no artefato e nos gatilhos de push. Commit 71be527. Validação do deploy e teste visual pendentes.

2026-12-01 — Etapa 3B parcial: ofertas pendentes/aceitas, contagem regressiva, marcadores DOM individuais/agrupados e rótulos/rota de oferta Canvas adaptados ao claro. Commits f970089 e 70f9729. Sem alteração de câmera, GPS ou regras de negócio. Versão permanece 1.0.240; atribuição, demais desenhos Canvas e validação visual/publicação pendentes.

2026-12-01 — v1.0.241: etapa 3B adicional, rota geral e indicador de velocidade/qualidade GPS com paleta clara, créditos OSM/CARTO e HUD. Commits 820204a e 511e0c3. Sem mudança de geometria. Restam revisão de desenhos de lojas e mapa de acompanhamento, validação de sobreposição dos créditos e testes reais de publicação/contraste.

2026-12-01 — v1.0.242: mapa SVG de acompanhamento usa CARTO claro/escuro, redesenha ao trocar tema e remove listener no fechamento; lojas Canvas adaptadas. Commit 125dd38. Implementação 3B avançada; validar tiles, créditos, contraste e interação em navegador real antes de concluir. Mapa SVG não possui fallback OSM automático nesta revisão.

2026-12-01 — v1.0.243: fallback individual de tiles SVG CARTO para OSM por evento de erro, legenda adaptada; sintaxe JS/JSON validada. Etapa 3B implementação prevista concluída, sujeita a testes de navegador. Etapa 4: testar claro/escuro/sistema, persistência, troca durante GPS e acompanhamento, falha de tiles, sobreposição de créditos, contraste e fluxos cliente/motorista/admin. Não alterar padrão escuro antes da aprovação visual.

2026-12-01 — v1.0.244: regressão relatada de exigência de chave no mapa; removido CARTO, restaurado endpoint público OSM em Canvas e SVG, filtro noturno local apenas nos tiles, créditos OSM preservados. Google Places permanece independente. Sintaxe validada; causa exata da mensagem e renderização em dispositivo ainda não confirmadas. Respeitar política de uso dos tiles OSM.

2026-12-01 — Etapa 4 iniciada: controlador theme.js executado em ambiente simulado com cinco estados iniciais (ausente, light, dark, system, inválido); verificados set, persistência, dataset, mudança de preferência do dispositivo e rejeição de valor inválido. Todos aprovados. Testes de DOM real, GPS, tiles e módulos ainda pendentes. Sem alteração funcional nesta rodada.

2026-12-01 — v1.0.245: por preferência do usuário, tiles OSM claros em todos os temas, removido filtro de inversão no Canvas e SVG. Interfaces continuam seguindo o tema. Sintaxe validada; publicação e teste visual pendentes.

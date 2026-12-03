# Agentes — componentes compartilhados

Leia ../AGENTS.md. Preserve os nove grupos atuais e procure reutilização antes de criar componentes. Separe apresentação, navegação, janelas e configuração; não introduza lógica de negócio específica de um perfil em componentes genéricos. Use tokens de theme.css, ícones e botões compartilhados. Preserve contratos, acessibilidade, foco e comportamento responsivo. Teste consumidores afetados. Componentes de acesso devem distinguir demonstração de autorização real; ocultar UI não protege dados. Não implementar login ou mudanças de fase sem autorização.

Atualização 1.0.354: a entrada de desenvolvimento é a Home pública; o seletor privado fica em #acesso, acessível pelo botão global de desenvolvimento. Login e cadastro são páginas reservadas. Não ativar produção sem autorização e segurança real.

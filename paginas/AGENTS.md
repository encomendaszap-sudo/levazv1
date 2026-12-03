# Agentes — páginas

Leia ../AGENTS.md. Cada página possui arquivo próprio e reutiliza componentes existentes. Registre rotas e perfis de modo coerente com configuracoes.js, carregamento HTML e gerenciador de páginas. Desenvolvimento: a entrada principal é a vitrine de perfis públicos e privados para visualização; não é login. Produção futura: a entrada principal será login, seguido de encaminhamento para perfil autorizado; páginas públicas somente conforme definição explícita. Não inferir classificação de perfis existentes. Não expor dados privados em demonstrações. Não implementar mudança de fase sem autorização. Teste rotas, retorno, estados vazios e acesso indevido quando aplicável.

Atualização 1.0.354: a entrada de desenvolvimento é a Home pública; o seletor privado fica em #acesso, acessível pelo botão global de desenvolvimento. Login e cadastro são páginas reservadas. Não ativar produção sem autorização e segurança real.

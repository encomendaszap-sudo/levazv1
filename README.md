# Dotas Sistema Base

Base de interface para novos projetos. Inclui seletor de perfis demonstrativo, navegação, painel de Administração, Configurações e janelas reutilizáveis.

## Abrir

Execute `node server.js` e abra [http://127.0.0.1:3000](http://127.0.0.1:3000). Também é possível hospedar `index.html`, `theme.css` e `theme.js` juntos em qualquer hospedagem estática.

## Personalizar

| Ajuste | Onde editar |
| --- | --- |
| Nome, subtítulo, versão, tema inicial e perfis | Objeto `app-config` em `index.html` |
| Preferências de cada projeto | Troque o `storageNamespace` em `app-config` |
| Cores e tipografia | Variáveis no início de `theme.css` e o link da fonte em `index.html` |
| Novas telas | Adicione a tela e sua rota no script de `index.html` |
| Novas janelas | Monte os itens em `windowModel` e use o componente `ModalWindow` |

A seleção do perfil é uma navegação de demonstração. Autenticação, permissões e funcionalidades de negócio entram quando o projeto derivado precisar delas. O servidor apenas entrega os arquivos da interface e responde a `/api/health`.

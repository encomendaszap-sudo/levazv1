// Fonte única da configuração interna do aplicativo.
window.DotasConfig = Object.freeze({
  "name": "Dotas Sistema Base",
  "subtitle": "Plataforma modular",
  "version": "1.0.357",
  "storageNamespace": "dotas.base",
  "defaultTheme": "light",
  "profiles": [
    {
      "id": "usuario",
      "title": "Usuário",
      "icon": "users"
    },
    {
      "id": "operacao",
      "title": "Operação",
      "icon": "box"
    },
    {
      "id": "gestao",
      "title": "Gestão",
      "icon": "route"
    },
    {
      "id": "administracao",
      "title": "Administração",
      "icon": "settings",
      "admin": true
    }
  ],
  "authentication": {
    "mode": "demo",
    "enforced": false
  },
  "phase": window.DotasEnvironment?.phase === "development" ? "development" : "production",
  "publicPages": [
    {
      "id": "home",
      "title": "Home",
      "icon": "box"
    },
    {
      "id": "landing",
      "title": "Landing page",
      "icon": "screen"
    },
    {
      "id": "login",
      "title": "Login",
      "icon": "users"
    },
    {
      "id": "cadastro",
      "title": "Cadastro",
      "icon": "users"
    }
  ]
});

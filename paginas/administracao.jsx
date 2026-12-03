import React from 'react';
const config = window.DotasConfig;
const profileRoute = item => window.DotasRoutes.profile(item.id);
    function ProfilePage({item}) {
const {Intro, Tiles, Toolbar} = window.BasePageUI;

      return <><Toolbar href={window.DotasRoutes.href("AccessPage")} label="Trocar perfil"/><Intro title={item.title} description={config.name}/>{item.admin ? <Tiles items={[
        {title:'Perfis de acesso',detail:'Ver os perfis da interface',glyph:'users',action:'profiles'},
        {title:'Configurações',detail:'Aparência e informações do aplicativo',glyph:'settings',href:window.DotasRoutes.href('SettingsPage')}
      ]}/> : <p className="empty">Nenhuma ferramenta configurada neste perfil.</p>}</>;
    }

(window.BasePageComponents ??= {})['administracao'] = ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));

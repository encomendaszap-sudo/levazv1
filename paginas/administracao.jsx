import React from 'react';
const config = JSON.parse(document.getElementById('app-config').textContent);
const profileRoute = item => '#perfil/' + encodeURIComponent(item.id);
    function ProfilePage({item}) {
const {Intro, Tiles, Toolbar} = window.BasePageUI;

      return <><Toolbar href="#acesso" label="Trocar perfil"/><Intro title={item.title} description={config.name}/>{item.admin ? <Tiles items={[
        {title:'Perfis de acesso',detail:'Ver os perfis da interface',glyph:'users',action:'profiles'},
        {title:'Configurações',detail:'Aparência e informações do aplicativo',glyph:'settings',href:profileRoute(item)+'/configuracoes'}
      ]}/> : <p className="empty">Nenhuma ferramenta configurada neste perfil.</p>}</>;
    }

(window.BasePageComponents ??= {})['administracao'] = ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));

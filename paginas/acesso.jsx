import React from 'react';
const config = JSON.parse(document.getElementById('app-config').textContent);
const profileRoute = item => '#perfil/' + encodeURIComponent(item.id);
    function AccessPage() {
const {Intro, Tiles, Toolbar} = window.BasePageUI;

      return <><Intro title={config.name} description="Escolha seu perfil de acesso"/><Tiles items={config.profiles.map(item=>({title:item.title,glyph:item.icon,href:profileRoute(item)}))}/><p className="note">Dotas Sistema Base · Versão {config.version}</p></>;
    }

(window.BasePageComponents ??= {})['AccessPage'] = AccessPage;
window.dispatchEvent(new Event('base-pages-ready'));

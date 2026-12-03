import React from 'react';
const config = JSON.parse(document.getElementById('app-config').textContent);
const profileRoute = item => '#perfil/' + encodeURIComponent(item.id);
function ProfilePage({item}) {
const {Intro, Tiles, Toolbar} = window.BasePageUI;
return <><Toolbar href="#acesso" label="Trocar perfil"/><Intro title={item.title} description={config.name}/><p className="empty">Nenhuma ferramenta configurada neste perfil.</p></>;
}

(window.BasePageComponents ??= {})['entregador'] = ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));

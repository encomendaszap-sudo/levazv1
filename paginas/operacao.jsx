import React from 'react';
const config = window.DotasConfig;
const profileRoute = item => window.DotasRoutes.profile(item.id);
function ProfilePage({item}) {
const {Intro, Tiles, Toolbar} = window.BasePageUI;
return <><Toolbar href={window.DotasRoutes.href("AccessPage")} label="Trocar perfil"/><Intro title={item.title} description={config.name}/><p className="empty">Nenhuma ferramenta configurada neste perfil.</p></>;
}

(window.BasePageComponents ??= {})['operacao'] = ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));

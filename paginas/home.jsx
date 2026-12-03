import React from 'react';
function PublicPage(){const {Intro,Tiles}=window.BasePageUI;const config=window.DotasConfig;return <><Intro title="Home" description="Página pública · visualização demonstrativa"/><Tiles items={config.publicPages.filter(p=>p.id!=='home').map(p=>({title:p.title,glyph:p.icon,href:'#publico/'+p.id}))}/></>}
(window.BasePageComponents ??= {})['public:home']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));

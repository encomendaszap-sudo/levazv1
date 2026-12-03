import React from 'react';
function PublicPage(){const {Intro,Tiles}=window.BasePageUI;const config=window.DotasConfig;return <><Intro title="Landing page" description="Página pública · visualização demonstrativa"/><p className="empty">Espaço reservado para conteúdo da landing page.</p><a className="nav-button" href={window.DotasRoutes.href(window.DotasConfig.phase==="development"?"public:home":"public:login")}>Voltar à entrada</a></>}
(window.BasePageComponents ??= {})['public:landing']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));

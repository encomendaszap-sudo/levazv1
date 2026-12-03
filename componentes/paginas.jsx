import React from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
const routes=window.DotasRoutes;
const shell=document.getElementById('roleShell'),dialog=document.getElementById('app-dialog');
let root;
const ready=()=>window.BaseIcon&&window.BaseButton&&window.BaseWindows&&window.BaseWindowItem&&['Intro','Tiles','Toolbar'].every(k=>window.BasePageUI?.[k])&&routes.routes.every(r=>window.BasePageComponents?.[r.key]);
function renderPage(focusHeading){
 if(!ready())return;
 const route=routes.resolve(location.hash);
 if(location.hash!==route.hash)history.replaceState(history.state,'',route.hash);
 if(dialog.open)dialog.close();
 const Page=window.BasePageComponents[route.key];
 root??=createRoot(shell);
 flushSync(()=>root.render(<Page item={route.profile}/>));
 shell.classList.remove('page-enter');
 if(focusHeading)requestAnimationFrame(()=>{shell.classList.add('page-enter');shell.querySelector('h1')?.focus({preventScroll:true})});
}
window.addEventListener('base-pages-ready',()=>renderPage(false));
window.addEventListener('hashchange',()=>renderPage(true));
renderPage(false);

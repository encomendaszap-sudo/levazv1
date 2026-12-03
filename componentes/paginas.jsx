import React from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
const routes=window.DotasRoutes;
const shell=document.getElementById('roleShell'),dialog=document.getElementById('app-dialog');
let root, pending, activeKey;
let generation=0;
const ready=()=>window.BaseLoading&&window.BaseIcon&&window.BaseButton&&window.BaseWindows&&window.BaseWindowItem&&['Intro','Tiles','Toolbar'].every(k=>window.BasePageUI?.[k])&&routes.routes.every(r=>window.BasePageComponents?.[r.key]);
function renderPage(focusHeading){
 if(!ready())return;
 const route=routes.resolve(location.hash);
 if(location.hash!==route.hash)history.replaceState(history.state,'',route.hash);
 if(route.key===activeKey&&!pending)return;
 if(dialog.open)dialog.close();
 const Page=window.BasePageComponents[route.key];
 root??=createRoot(shell);
 const token=++generation;
 if(pending)cancelAnimationFrame(pending);
 const commit=()=>{if(token!==generation)return;pending=null;activeKey=route.key;flushSync(()=>root.render(<Page item={route.profile}/>));shell.setAttribute('aria-busy','false');shell.classList.remove('page-enter');if(focusHeading)requestAnimationFrame(()=>{if(token===generation){shell.classList.add('page-enter');shell.querySelector('h1')?.focus({preventScroll:true})}})};
 if(!focusHeading){commit();return;}
 shell.setAttribute('aria-busy','true');
 flushSync(()=>root.render(<window.BaseLoading variant={['public:login','public:cadastro'].includes(route.key)?'form':'cards'}/>));
 pending=requestAnimationFrame(()=>{pending=requestAnimationFrame(commit)});
 return;

}
window.addEventListener('base-pages-ready',()=>renderPage(false));
window.addEventListener('hashchange',()=>renderPage(true));
renderPage(false);

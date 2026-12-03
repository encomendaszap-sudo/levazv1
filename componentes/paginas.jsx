import React from 'react';
const config=window.DotasConfig;
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
let pageRoot;
    window.BasePages = {
      render(host, profile, settings, publicId) {
        const {AccessPage, SettingsPage} = window.BasePageComponents;
        const PublicPage = publicId && window.BasePageComponents['public:'+publicId];
        const ProfilePage = profile && window.BasePageComponents[profile.id];
        pageRoot ??= createRoot(host);
        flushSync(() => pageRoot.render(PublicPage ? <PublicPage/> : settings ? <SettingsPage item={profile}/> : profile ? <ProfilePage item={profile}/> : <AccessPage/>));
      }
    };
const shell=document.getElementById('roleShell'), dialog=document.getElementById('app-dialog');
      function renderPage(focusHeading) {
        if (dialog.open) dialog.close();
        const [, id, section] = /^#perfil\/([^/]+)(?:\/([^/]+))?$/.exec(location.hash) || [];
        const profile = config.phase === 'development' ? config.profiles.find(item => encodeURIComponent(item.id) === id) : null;
        const requested = config.publicPages.find(p=>location.hash==='#publico/'+p.id)?.id;
        const publicId = config.phase === 'development' ? requested || (!location.hash ? 'home' : null) : (requested && requested !== 'home' ? requested : 'login');
        const settings = section === 'configuracoes' && profile?.admin;
        if (!window.BasePages || !window.BasePageUI || !['AccessPage','SettingsPage',...config.profiles.map(p=>p.id),...config.publicPages.map(p=>'public:'+p.id)].every(key=>window.BasePageComponents?.[key])) return;
        window.BasePages.render(shell, profile, settings, publicId);
        shell.classList.remove('page-enter');
        if (!focusHeading) return;
        requestAnimationFrame(() => {
          shell.classList.add('page-enter');
          shell.querySelector('h1')?.focus({ preventScroll: true });
        });
      }


const ready=()=>window.BaseIcon && window.BaseButton && window.BaseWindows && window.BaseWindowItem && ['Intro','Tiles','Toolbar'].every(k=>window.BasePageUI?.[k]) && ['AccessPage','SettingsPage',...config.profiles.map(p=>p.id),...config.publicPages.map(p=>'public:'+p.id)].every(k=>window.BasePageComponents?.[k]);
function notifyReady(){if(ready()) renderPage(false);}
window.addEventListener('base-pages-ready',notifyReady);
window.addEventListener('hashchange',()=>{if(ready())renderPage(true);});
notifyReady();

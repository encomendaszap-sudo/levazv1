import React from 'react';
const config = JSON.parse(document.getElementById('app-config').textContent);
const profileRoute = item => '#perfil/' + encodeURIComponent(item.id);
function Icon({name}) { return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><use href={'#icon-' + name}/></svg>; }
    function Intro({title, description}) {
      return <header className="intro"><p className="eyebrow">{config.subtitle}</p><h1 tabIndex={-1}>{title}</h1><p className="intro-description" hidden={!description}>{description}</p></header>;
    }
    function Tile({title, detail, glyph, href, action}) {
      const body = <><span className="tile-icon"><Icon name={glyph}/></span><strong>{title}</strong><span className="tile-detail" hidden={!detail}>{detail}</span><Icon name="next"/></>;
      return href ? <a className="tile" href={href}>{body}</a> : <button type="button" className="tile" data-open-window={action}>{body}</button>;
    }
    function Tiles({items}) { return <div className="tile-grid">{items.map(item => <Tile key={item.title} {...item}/>)}</div>; }
    function Toolbar({href,label}) {
      return <nav className="toolbar" aria-label="Navegação"><a href={href} className="nav-button"><Icon name="back"/>{label}</a><button className="icon-button" type="button" data-open-window="quick" aria-label="Configurações rápidas"><Icon name="settings"/></button></nav>;
    }

window.BasePageUI = { Intro, Tiles, Toolbar };
window.dispatchEvent(new Event('base-pages-ready'));

import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
let pageRoot;
    window.BasePages = {
      render(host, profile, settings) {
        const {AccessPage, SettingsPage} = window.BasePageComponents;
        const ProfilePage = profile && window.BasePageComponents[profile.id];
        pageRoot ??= createRoot(host);
        flushSync(() => pageRoot.render(settings ? <SettingsPage item={profile}/> : profile ? <ProfilePage item={profile}/> : <AccessPage/>));
      }
    };
    const notifyReady = () => { if (window.BasePageUI && ['AccessPage','SettingsPage',...config.profiles.map(p=>p.id)].every(key=>window.BasePageComponents?.[key])) window.dispatchEvent(new Event('base-react-ready')); };
    window.addEventListener('base-pages-ready', notifyReady);
    notifyReady();

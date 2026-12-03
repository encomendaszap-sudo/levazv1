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
    function AccessPage() {
      return <><Intro title={config.name} description="Escolha seu perfil de acesso"/><Tiles items={config.profiles.map(item=>({title:item.title,glyph:item.icon,href:profileRoute(item)}))}/><p className="note">Seleção de perfil para demonstração da interface.</p></>;
    }
    function ProfilePage({item}) {
      return <><Toolbar href="#acesso" label="Trocar perfil"/><Intro title={item.title} description={config.name}/>{item.admin ? <Tiles items={[
        {title:'Perfis de acesso',detail:'Ver os perfis da interface',glyph:'users',action:'profiles'},
        {title:'Configurações',detail:'Aparência e informações do aplicativo',glyph:'settings',href:profileRoute(item)+'/configuracoes'}
      ]}/> : <p className="empty">Nenhuma ferramenta configurada neste perfil.</p>}</>;
    }
    function SettingsPage({item}) {
      return <><Toolbar href={profileRoute(item)} label="Administração"/><Intro title="Configurações" description={config.name}/><Tiles items={[
        {title:'Aparência',detail:'Tema claro, escuro ou automático',glyph:'sun',action:'theme'},
        {title:'Sobre o aplicativo',detail:'Nome e versão',glyph:'screen',action:'about'}
      ]}/></>;
    }

window.BasePageComponents = { AccessPage, ProfilePage, SettingsPage };
window.dispatchEvent(new Event('base-pages-ready'));

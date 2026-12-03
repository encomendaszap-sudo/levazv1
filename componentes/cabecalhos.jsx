import React from 'react';
const config = JSON.parse(document.getElementById('app-config').textContent);
    function Intro({title, description}) {
      return <header className="intro"><p className="eyebrow">{config.subtitle}</p><h1 tabIndex={-1}>{title}</h1><p className="intro-description" hidden={!description}>{description}</p></header>;
    }

(window.BasePageUI ??= {}).Intro = Intro;

window.dispatchEvent(new Event('base-pages-ready'));

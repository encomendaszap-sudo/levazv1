import React,{useState,useRef,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
const config=window.DotasConfig;
const key=config.storageNamespace+'.dev-position';
const clamp=p=>({x:Math.max(0,Math.min(document.documentElement.clientWidth-48,p.x)),y:Math.max(0,Math.min(document.body.clientHeight-72,p.y))});
function DevMenu(){
 const [pos,setPos]=useState(()=>{try{const p=JSON.parse(localStorage.getItem(key));if(Number.isFinite(p?.x)&&Number.isFinite(p?.y))return clamp(p)}catch{}return clamp({x:document.documentElement.clientWidth-62,y:document.body.clientHeight-80})});
 const [open,setOpen]=useState(false),drag=useRef(null),moved=useRef(false),button=useRef(null);
 useEffect(()=>{const resize=()=>setPos(p=>clamp(p));const close=()=>setOpen(false);const escape=e=>{if(e.key==='Escape'){setOpen(false);button.current?.focus()}};window.addEventListener('resize',resize);window.addEventListener('hashchange',close);window.addEventListener('keydown',escape);return()=>{window.removeEventListener('resize',resize);window.removeEventListener('hashchange',close);window.removeEventListener('keydown',escape)}},[]);
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(pos))}catch{}},[pos]);
 const down=e=>{if(e.button!==0)return;drag.current={x:e.clientX,y:e.clientY,pos};moved.current=false;e.currentTarget.setPointerCapture(e.pointerId)};
 const move=e=>{if(!drag.current)return;const d=drag.current,dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>5)moved.current=true;if(moved.current){setOpen(false);setPos(clamp({x:d.pos.x+dx,y:d.pos.y+dy}))}};
 const end=()=>{drag.current=null};
 const link=(title,href)=><a key={href} href={href} onClick={()=>setOpen(false)}>{title}</a>;
 return <><div className="dev-fab-wrap" style={{left:pos.x,top:pos.y}}><button ref={button} className="dev-fab" aria-label="Menu de desenvolvimento" aria-expanded={open} aria-controls="dev-panel" onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={()=>{end();moved.current=false}} onClick={e=>{if(e.detail===0||!moved.current)setOpen(v=>!v);moved.current=false}}>&lt;/&gt;</button></div>{open&&<nav id="dev-panel" className="dev-panel" aria-label="Navegação de desenvolvimento" style={{left:Math.max(8,Math.min(pos.x,document.documentElement.clientWidth-276)),...(pos.y>document.body.clientHeight/2?{bottom:document.body.clientHeight-pos.y+8}:{top:pos.y+72})}}><strong>Desenvolvimento</strong>{window.DotasRoutes.routes.filter(r=>r.group==='development').map(r=>link(r.title,r.hash))}<small>Páginas públicas</small>{window.DotasRoutes.routes.filter(r=>r.group==='public').map(r=>link(r.title,r.hash))}<small>Páginas privadas · demonstração</small>{window.DotasRoutes.routes.filter(r=>r.group==='private').map(r=>link(r.title,r.hash))}<small>Ferramentas</small><button onClick={()=>location.reload()}>Recarregar página</button><button onClick={()=>{setPos(clamp({x:document.documentElement.clientWidth-62,y:document.body.clientHeight-80}));setOpen(false)}}>Restaurar posição</button><span className="note">Versão {config.version}</span></nav>}</>
}
if(config.phase==='development')createRoot(document.getElementById('dev-host')).render(<DevMenu/>);

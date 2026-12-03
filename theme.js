/* LEVAZ.THEME — independente das regras de negócio */
(function(){
 'use strict';
 const key='eletro-silvania.theme.preference.v1',valid=['light','dark','system'];
 const media=window.matchMedia('(prefers-color-scheme: dark)');
 let preference='light';
 try{const saved=localStorage.getItem(key);if(valid.includes(saved))preference=saved;}catch(_){}
 const resolved=()=>preference==='system'?(media.matches?'dark':'light'):preference;
 function apply(){
  const theme=resolved();
  document.documentElement.dataset.levazTheme=theme;
  window.dispatchEvent(new CustomEvent('levaz:themechange',{detail:{preference,theme}}));
 }
 function set(value){
  if(!valid.includes(value))return false;
  preference=value;try{localStorage.setItem(key,value);}catch(_){}
  apply();return true;
 }
 function changed(){if(preference==='system')apply();}
 if(media.addEventListener)media.addEventListener('change',changed);else if(media.addListener)media.addListener(changed);
 window.LevaZTheme=Object.freeze({getPreference:()=>preference,getTheme:resolved,set,token:name=>getComputedStyle(document.documentElement).getPropertyValue('--theme-'+name).trim()});
 apply();
})();

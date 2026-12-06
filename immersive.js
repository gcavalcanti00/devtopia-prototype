/* DevTopia welcome flow and immersive-world controls */
(()=>{'use strict';
const copy={
  pt:{welcomeBrand:'nVerse · primeiro mundo',welcomeEyebrow:'PRIMEIRO MUNDO · PROTÓTIPO',welcomeTitle:'DevTopia começa com uma casa.',welcomeCopy:'Entre na cena, caminhe pelos cômodos e descubra os pontos de uma vizinhança em construção.',featureOne:'8 pontos para descobrir',featureTwo:'Economia simbólica',featureThree:'Mapa nFollow no computador',welcomeEnter:'Entrar como visitante',welcomeLogin:'Login · planejado',welcomeNote:'Sem cadastro neste protótipo. Perfil, descobertas e economia ficam apenas neste navegador.',welcomeCaption:'A primeira casa',welcomeCaptionSmall:'Cena interativa · 01',worldBrand:'MUNDO 01 · DEVTOPIA',menuButton:'Menu',fullscreenLabel:'Tela cheia',exitFullscreenLabel:'Sair da tela cheia',menuHeading:'Atalhos do mundo',worldDashboard:'Painel do visitante',worldEconomy:'Economia',worldInventory:'Mochila',worldSettings:'Configurações',worldAccess:'Login / acesso',worldLogin:'Sobre o login',worldHome:'Voltar à tela inicial',worldLanguage:'Idioma',worldHint:'Setas ou WASD para andar · toque/clique no chão para caminhar',loginKicker:'ACESSO · CONCEITO',loginTitle:'Login real ainda não está conectado',loginCopy:'Para oferecer contas seguras, o próximo passo exige um provedor de autenticação e um backend. GitHub Pages serve os arquivos do protótipo, mas não valida usuários nem protege dados de conta.',loginNote:'Esta demonstração não solicita nem armazena senhas. Por enquanto, entre como visitante; os dados do protótipo ficam neste navegador.',loginGuest:'Continuar como visitante',close:'Fechar',fullscreenUnsupported:'Tela cheia não está disponível neste navegador.',fullscreenError:'O navegador não permitiu ativar a tela cheia.'},
  en:{welcomeBrand:'nVerse · first world',welcomeEyebrow:'FIRST WORLD · PROTOTYPE',welcomeTitle:'DevTopia begins with a home.',welcomeCopy:'Step into the scene, walk through the rooms and discover places in a neighborhood still taking shape.',featureOne:'8 places to discover',featureTwo:'Symbolic economy',featureThree:'nFollow map on the computer',welcomeEnter:'Enter as a visitor',welcomeLogin:'Login · planned',welcomeNote:'No account is needed for this prototype. Profile, discoveries and economy stay in this browser only.',welcomeCaption:'The first home',welcomeCaptionSmall:'Interactive scene · 01',worldBrand:'WORLD 01 · DEVTOPIA',menuButton:'Menu',fullscreenLabel:'Fullscreen',exitFullscreenLabel:'Exit fullscreen',menuHeading:'World shortcuts',worldDashboard:'Visitor dashboard',worldEconomy:'Economy',worldInventory:'Backpack',worldSettings:'Settings',worldAccess:'Login / access',worldLogin:'About login',worldHome:'Back to welcome',worldLanguage:'Language',worldHint:'Arrow keys or WASD to move · tap/click the ground to walk',loginKicker:'ACCESS · CONCEPT',loginTitle:'Real login is not connected yet',loginCopy:'Secure accounts require an authentication provider and a backend. GitHub Pages serves this prototype’s files, but it does not validate users or protect account data.',loginNote:'This demo does not request or store passwords. For now, enter as a visitor; prototype data stays in this browser.',loginGuest:'Continue as visitor',close:'Close',fullscreenUnsupported:'Fullscreen is not available in this browser.',fullscreenError:'The browser did not allow fullscreen.'}
};
const welcome=document.getElementById('welcome-screen');
const loginDialog=document.getElementById('login-preview');
const menu=document.getElementById('world-menu');
const menuToggle=document.getElementById('world-menu-toggle');
const fullscreenButton=document.getElementById('world-fullscreen');
const fullscreenLabel=document.getElementById('world-fullscreen-label');
const feedback=document.getElementById('world-feedback');
let feedbackTimer=0;
function activeLang(){return document.documentElement.lang.toLowerCase().startsWith('en')?'en':'pt'}
function t(key){return copy[activeLang()][key]||key}
function applyLabels(){
  const lang=activeLang();
  document.querySelectorAll('[data-extra-i]').forEach(el=>{const value=copy[lang][el.dataset.extraI];if(value)el.textContent=value});
  document.querySelectorAll('.world-menu-language-label').forEach(el=>el.textContent=copy[lang].worldLanguage);
  document.title=lang==='en'?'DevTopia · Welcome':'DevTopia · Boas-vindas';
  if(closeInfo)closeInfo.setAttribute('aria-label',copy[lang].close);
  if(menu){menu.setAttribute('aria-label',copy[lang].menuHeading);menu.querySelector('.world-language').setAttribute('aria-label',copy[lang].worldLanguage)}
  renderFullscreen();
}
function renderFullscreen(){
  if(!fullscreenButton||!fullscreenLabel)return;
  const isFullscreen=Boolean(document.fullscreenElement);
  fullscreenLabel.textContent=t(isFullscreen?'exitFullscreenLabel':'fullscreenLabel');
  fullscreenButton.setAttribute('aria-label',fullscreenLabel.textContent);
  fullscreenButton.setAttribute('aria-pressed',String(isFullscreen));
}
function setMenu(open){
  if(!menu||!menuToggle)return;
  menu.hidden=!open;
  menuToggle.setAttribute('aria-expanded',String(open));
}
function showFeedback(message){
  feedback.textContent=message;
  feedback.hidden=false;
  window.clearTimeout(feedbackTimer);
  feedbackTimer=window.setTimeout(()=>{feedback.hidden=true},3800);
}
function enterWorld(){
  welcome.hidden=true;
  document.body.classList.add('world-mode');
  document.body.classList.remove('has-hotspot-info');
  setMenu(false);
}
function exitWorld(){
  document.body.classList.remove('world-mode','has-hotspot-info');
  welcome.hidden=false;
  setMenu(false);
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
}
function openLoginConcept(){
  setMenu(false);
  if(!loginDialog.open)loginDialog.showModal();
}
async function toggleFullscreen(){
  if(document.fullscreenElement){
    try{await document.exitFullscreen()}catch{showFeedback(t('fullscreenError'))}
    return;
  }
  if(!document.fullscreenEnabled||!document.documentElement.requestFullscreen){showFeedback(t('fullscreenUnsupported'));return;}
  try{await document.documentElement.requestFullscreen()}catch{showFeedback(t('fullscreenError'))}
}
document.getElementById('welcome-enter').addEventListener('click',enterWorld);
document.getElementById('welcome-login').addEventListener('click',openLoginConcept);
document.getElementById('world-login').addEventListener('click',openLoginConcept);
document.getElementById('login-preview-close').addEventListener('click',()=>loginDialog.close());
document.getElementById('login-preview-enter').addEventListener('click',()=>{loginDialog.close();enterWorld()});
loginDialog.addEventListener('click',event=>{if(event.target===loginDialog)loginDialog.close()});
menuToggle.addEventListener('click',()=>setMenu(menu.hidden));
document.getElementById('world-home').addEventListener('click',exitWorld);
document.getElementById('world-fullscreen').addEventListener('click',toggleFullscreen);
menu.querySelectorAll('[data-open-panel]').forEach(button=>button.addEventListener('click',()=>setMenu(false)));
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&!loginDialog.open)setMenu(false)});
document.addEventListener('fullscreenchange',renderFullscreen);
document.querySelectorAll('[data-set-lang]').forEach(button=>button.addEventListener('click',applyLabels));
document.getElementById('pt').addEventListener('click',applyLabels);
document.getElementById('en').addEventListener('click',applyLabels);
const sideTop=document.querySelector('.side-top');
const closeInfo=document.createElement('button');
closeInfo.type='button';closeInfo.className='world-info-close';closeInfo.textContent='×';closeInfo.setAttribute('aria-label',t('close'));sideTop.prepend(closeInfo);
closeInfo.addEventListener('click',()=>document.body.classList.remove('has-hotspot-info'));
document.querySelectorAll('.hotspot').forEach(button=>button.addEventListener('click',()=>document.body.classList.add('has-hotspot-info')));
applyLabels();
})();

// Dvl's Mojo — Copyright © 2026 | dvlsmojo@gmail.com

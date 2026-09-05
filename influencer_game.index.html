<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,minimum-scale=1.0,user-scalable=no,viewport-fit=cover">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Influencer">
<meta name="theme-color" content="#06061a">
<link rel="manifest" href="manifest.json">
<link rel="apple-touch-icon" href="icon-512.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="icon-512.png">
<title>📱 Influencer – A Jornada das Campanhas</title>
<style>
/* ── RESET & BASE ─────────────────────────────────────── */
*{margin:0;padding:0;box-sizing:border-box;
  -webkit-tap-highlight-color:transparent;
  -webkit-touch-callout:none;
  -webkit-user-select:none;user-select:none}
html,body{
  width:100%;height:100%;
  background:#06061a;
  overflow:hidden;
  font-family:'Segoe UI',system-ui,sans-serif;
  /* Safe area for iPhone notch / home bar */
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}
input,textarea{-webkit-user-select:text;user-select:text}
/* ── LAYOUT ───────────────────────────────────────────── */
#app{
  width:100%;height:100%;
  display:flex;align-items:center;justify-content:center;
  position:fixed;inset:0;
}
#game-wrap{
  width:100%;height:100%;
  max-width:480px;
  display:flex;flex-direction:column;
  position:relative;
  background:#000;
}
/* ── SCREENS ──────────────────────────────────────────── */
.screen{
  position:absolute;inset:0;
  display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  padding:max(20px,env(safe-area-inset-top)) 20px max(20px,env(safe-area-inset-bottom));
  overflow-y:auto;overflow-x:hidden;
  box-sizing:border-box;
  -webkit-overflow-scrolling:touch;
}
.hidden{display:none!important}
/* ── BUTTONS ──────────────────────────────────────────── */
.btn-main{
  width:100%;background:linear-gradient(135deg,#a78bfa,#7c3aed);
  border:none;border-radius:14px;padding:16px 24px;color:#fff;
  font-size:clamp(14px,4vw,17px);font-weight:700;letter-spacing:1px;
  cursor:pointer;box-shadow:0 6px 24px rgba(124,58,237,.5);
  margin-top:8px;font-family:inherit;touch-action:manipulation;
}
.btn-main:active{transform:scale(.97);opacity:.9}
.btn-ghost{
  width:100%;background:transparent;
  border:1px solid rgba(255,255,255,.25);border-radius:14px;
  padding:13px 24px;color:rgba(255,255,255,.72);
  font-size:clamp(13px,3.5vw,15px);cursor:pointer;margin-top:6px;
  font-family:inherit;touch-action:manipulation;
}
.btn-ghost:active{opacity:.7}
.btn-back{
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);
  color:#fff;border-radius:8px;padding:8px 14px;cursor:pointer;
  font-size:13px;font-family:inherit;touch-action:manipulation;flex-shrink:0;
}
/* ── INPUTS ───────────────────────────────────────────── */
input{
  background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);
  border-radius:10px;padding:13px 14px;color:#fff;
  font-size:clamp(14px,4vw,16px);outline:none;width:100%;
  font-family:inherit;-webkit-user-select:text;user-select:text;
  -webkit-appearance:none;
}
/* ── DOTS ─────────────────────────────────────────────── */
.dots{display:flex;gap:10px;flex-wrap:wrap}
.dot{
  width:clamp(34px,9vw,42px);height:clamp(34px,9vw,42px);
  border-radius:50%;cursor:pointer;border:2px solid rgba(255,255,255,.1);
  transition:transform .12s;touch-action:manipulation;flex-shrink:0;
}
.dot.active{outline:3px solid #a78bfa;outline-offset:3px;transform:scale(1.18)}
.dot:active{transform:scale(1.05)}
/* ── CHIPS ────────────────────────────────────────────── */
.chips{display:flex;gap:10px}
.chip{
  flex:1;padding:12px 6px;border-radius:10px;cursor:pointer;
  border:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);
  color:#fff;font-size:clamp(13px,3.5vw,14px);font-family:inherit;
  transition:all .12s;touch-action:manipulation;
}
.chip.active{background:rgba(167,139,250,.28);border-color:#a78bfa}
/* ── LABELS ───────────────────────────────────────────── */
.label{color:#a78bfa;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px}
/* ── GAME CANVAS ──────────────────────────────────────── */
#game-canvas{
  display:block;width:100%;
  /* fill height minus controls */
  flex:1;touch-action:none;
}
/* ── CONTROLS BAR ─────────────────────────────────────── */
#ctrl-bar{
  background:rgba(0,0,0,.88);
  display:flex;align-items:center;justify-content:space-between;
  padding:10px 20px;
  padding-bottom:max(12px,env(safe-area-inset-bottom));
  padding-left:max(20px,env(safe-area-inset-left));
  padding-right:max(20px,env(safe-area-inset-right));
  min-height:clamp(92px,24vw,116px);
  flex-shrink:0;touch-action:none;
  position:relative;
  border-top:1px solid rgba(255,255,255,.08);
}
/* ── ARROW BUTTONS ────────────────────────────────────── */
#arrow-btns{
  display:flex;gap:10px;align-items:center;flex-shrink:0;
}
.arrow-btn{
  width:clamp(64px,17vw,80px);height:clamp(64px,17vw,80px);
  border-radius:18px;
  background:rgba(255,255,255,.12);
  border:2px solid rgba(255,255,255,.28);
  color:#fff;font-size:clamp(26px,7vw,34px);
  cursor:pointer;touch-action:none;
  display:flex;align-items:center;justify-content:center;
  user-select:none;-webkit-user-select:none;flex-shrink:0;
  transition:background .06s,transform .06s;
  box-shadow:0 2px 12px rgba(0,0,0,.4);
}
.arrow-btn.pressed{
  background:rgba(167,139,250,.38);
  border-color:#a78bfa;
  transform:scale(.93);
}
/* ── JUMP BUTTON ──────────────────────────────────────── */
#jump-btn{
  width:clamp(82px,22vw,100px);height:clamp(82px,22vw,100px);
  border-radius:50%;
  background:linear-gradient(135deg,rgba(167,139,250,.4),rgba(124,58,237,.6));
  border:3px solid #a78bfa;color:#fff;
  font-size:clamp(13px,3.5vw,16px);font-weight:700;
  cursor:pointer;touch-action:none;letter-spacing:.5px;
  box-shadow:0 0 28px rgba(167,139,250,.55),0 4px 16px rgba(0,0,0,.5);
  font-family:inherit;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  flex-direction:column;gap:2px;
}
#jump-btn.pressed{
  background:rgba(167,139,250,.7);
  transform:scale(.93);
  box-shadow:0 0 14px rgba(167,139,250,.4);
}
/* ── PAUSE BTN ────────────────────────────────────────── */
#pause-btn{
  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);
  color:rgba(255,255,255,.8);border-radius:10px;
  padding:6px 16px;font-size:12px;font-weight:600;cursor:pointer;
  font-family:inherit;touch-action:manipulation;
  letter-spacing:.5px;
}
#pause-btn:active{background:rgba(255,255,255,.25);}
/* ── STAT BOX ─────────────────────────────────────────── */
.stat-box{
  background:rgba(0,0,0,.28);border-radius:16px;padding:16px 20px;
  width:100%;display:flex;flex-direction:column;gap:12px;
}
.s-row{display:flex;justify-content:space-between;align-items:center;color:#fff;font-size:clamp(12px,3.5vw,14px)}
.s-row span{color:rgba(255,255,255,.7)}
/* ── LEVEL CARD ───────────────────────────────────────── */
.lv-card{
  display:flex;align-items:center;gap:10px;
  background:rgba(255,255,255,.05);border-radius:10px;
  padding:8px 14px;border:1px solid rgba(255,255,255,.08);width:100%;
}
/* ── INFO ROW ─────────────────────────────────────────── */
.info-row{display:flex;justify-content:space-between;align-items:center}
.info-row span{color:rgba(255,255,255,.6);font-size:clamp(11px,3vw,13px)}
.info-row b{color:#fff;font-size:clamp(11px,3vw,13px)}
/* ── ANIMATIONS ───────────────────────────────────────── */
@keyframes twink{0%,100%{opacity:.15;transform:scale(.6)}50%{opacity:1;transform:scale(1.3)}}
@keyframes fall{0%{opacity:1;transform:translateY(-10px) rotate(0deg)}100%{opacity:0;transform:translateY(115vh) rotate(720deg)}}
@keyframes pop{0%{transform:scale(0)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes glow{0%,100%{text-shadow:0 0 28px rgba(255,193,7,.5)}50%{text-shadow:0 0 55px rgba(255,193,7,1)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
@keyframes glow{0%,100%{text-shadow:0 0 28px rgba(255,193,7,.5)}50%{text-shadow:0 0 55px rgba(255,193,7,1)}}
@keyframes fall{0%{opacity:1;transform:translateY(-10px) rotate(0)}100%{opacity:0;transform:translateY(115vh) rotate(720deg)}}
@keyframes pop{0%{transform:scale(0)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
/* ── FULLSCREEN BUTTON ────────────────────────────────── */
#fs-btn{
  position:fixed;top:max(6px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));
  z-index:999;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.25);
  color:rgba(255,255,255,.75);border-radius:8px;
  padding:5px 10px;font-size:16px;cursor:pointer;touch-action:manipulation;
}
/* ── INSTALL BANNER ───────────────────────────────────── */
#install-banner{
  display:none;position:fixed;bottom:max(12px,env(safe-area-inset-bottom));
  left:12px;right:12px;z-index:1000;
  background:linear-gradient(135deg,#1e0a50,#0e0428);
  border:1px solid rgba(167,139,250,.4);border-radius:16px;
  padding:14px 16px;align-items:center;gap:12px;
  box-shadow:0 8px 32px rgba(0,0,0,.6);
}
#install-banner.show{display:flex}
/* ── PORTRAIT LOCK MSG ────────────────────────────────── */
#landscape-msg{
  display:none;position:fixed;inset:0;z-index:9999;
  background:#06061a;align-items:center;justify-content:center;
  flex-direction:column;gap:16px;text-align:center;padding:40px;
}
@media(orientation:landscape) and (max-height:500px){
  #landscape-msg{display:flex}
}
</style>
</head>
<body>
<div id="app">
<div id="game-wrap">

<!-- FULLSCREEN -->
<button id="fs-btn" onclick="toggleFS()" title="Tela cheia">⛶</button>

<!-- ══ TITLE ══════════════════════════════════════════════ -->
<div id="scr-title" class="screen" style="background:linear-gradient(160deg,#06061a,#12063a 50%,#1e0a50)">
  <div id="title-stars" style="position:absolute;inset:0;pointer-events:none;overflow:hidden"></div>
  <div style="display:flex;flex-direction:column;align-items:center;gap:clamp(10px,3vw,14px);z-index:1;width:100%">
    <div style="font-size:clamp(60px,18vw,80px);animation:float 2.2s ease-in-out infinite;filter:drop-shadow(0 0 28px rgba(255,193,7,.9))">📱</div>
    <h1 style="font-size:clamp(30px,9vw,42px);font-weight:900;color:#fff;margin:0;letter-spacing:6px;animation:glow 2s infinite;line-height:1;text-align:center">INFLUENCER</h1>
    <p style="color:#a78bfa;font-size:clamp(10px,2.8vw,13px);margin:0;letter-spacing:3px;font-weight:300">A JORNADA DAS CAMPANHAS</p>
    <div style="display:flex;flex-direction:column;gap:6px;width:100%;margin-top:4px" id="lv-list"></div>
    <div style="background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:13px 16px;width:100%;display:flex;flex-direction:column;gap:8px">
      <div class="info-row"><span>📱 Por Campanha</span><b>R$ 150,00</b></div>
      <div class="info-row"><span>🔥 Sistema de Combo</span><b>Bônus +R$50</b></div>
      <div class="info-row"><span>⚡ Power-ups</span><b>Tempo · Turbo · Ímã</b></div>
      <div class="info-row"><span>❤️ Vidas</span><b>3 corações</b></div>
    </div>
    <button class="btn-main" onclick="startCustomize()">🎮 COMEÇAR JORNADA</button>
    <button class="btn-ghost" id="btn-history" style="display:none" onclick="showHistory()">📊 Ver Histórico</button>
    <p style="color:rgba(255,255,255,.3);font-size:11px;margin-top:4px">🕹 Joystick virtual + Double Jump</p>
  </div>
</div>

<!-- ══ CUSTOMIZE ══════════════════════════════════════════ -->
<div id="scr-customize" class="screen hidden" style="background:linear-gradient(180deg,#06061a,#12063a 40%,#1e0a50);justify-content:flex-start;padding-top:max(16px,env(safe-area-inset-top))">
  <div style="display:flex;align-items:center;gap:10px;width:100%;margin-bottom:12px">
    <button class="btn-back" onclick="showScreen('title')">← Voltar</button>
    <h2 style="color:#fff;font-size:clamp(15px,4.5vw,18px);font-weight:700;margin:0;flex:1;text-align:center">✨ Criar Personagem</h2>
  </div>
  <canvas id="preview-canvas" width="180" height="220" style="border-radius:16px;border:2px solid rgba(167,139,250,.4);box-shadow:0 0 28px rgba(124,58,237,.4);margin:0 auto 14px;max-width:160px"></canvas>
  <div style="width:100%;display:flex;flex-direction:column;gap:14px">
    <div>
      <div class="label">Nome Artístico</div>
      <input id="char-name" type="text" value="Influencer" maxlength="18" placeholder="Seu nome artístico..." oninput="updatePreview()" autocomplete="off" autocorrect="off" spellcheck="false">
    </div>
    <div>
      <div class="label">Sexo</div>
      <div class="chips">
        <button class="chip active" id="chip-female" onclick="selectGender('female')">👩 Feminino</button>
        <button class="chip" id="chip-male" onclick="selectGender('male')">👨 Masculino</button>
      </div>
    </div>
    <div>
      <div class="label">Cor de Pele</div>
      <div class="dots" id="skin-dots"></div>
    </div>
    <div>
      <div class="label">Cor de Cabelo</div>
      <div class="dots" id="hair-dots"></div>
    </div>
    <div id="hair-style-row">
      <div class="label">Estilo do Cabelo</div>
      <div class="chips" id="hair-style-chips">
        <button class="chip active" id="hs-long"    onclick="selectHairStyle('long')">💇 Longo</button>
        <button class="chip"        id="hs-short"   onclick="selectHairStyle('short')">✂️ Curto</button>
        <button class="chip"        id="hs-wavy"    onclick="selectHairStyle('wavy')">🌊 Ondulado</button>
        <button class="chip"        id="hs-ponytail" onclick="selectHairStyle('ponytail')">🎀 Rabo</button>
      </div>
    </div>
    <div>
      <div class="label">Roupa</div>
      <div class="dots" id="outfit-dots"></div>
    </div>
    <button class="btn-main" onclick="launchGame()">🌸 INICIAR AVENTURA</button>
  </div>
</div>

<!-- ══ GAME ════════════════════════════════════════════════ -->
<div id="scr-game" class="hidden" style="position:absolute;inset:0;display:flex;flex-direction:column;background:#000">
  <canvas id="game-canvas"></canvas>
  <div id="ctrl-bar">
    <!-- Arrow buttons (left) -->
    <div id="arrow-btns">
      <button class="arrow-btn" id="btn-left">&#8592;</button>
      <button class="arrow-btn" id="btn-right">&#8594;</button>
    </div>
    <!-- Center: pause -->
    <button id="pause-btn" onclick="togglePause()">⏸ Pausa</button>
    <!-- Jump (right) -->
    <button id="jump-btn">
      <span style="font-size:clamp(18px,5vw,22px)">↑</span>
      <span>PULAR</span>
    </button>
  </div>
</div>

<!-- ══ LEVEL WIN ══════════════════════════════════════════ -->
<div id="scr-levelwin" class="screen hidden"></div>

<!-- ══ GAME OVER ══════════════════════════════════════════ -->
<div id="scr-gameover" class="screen hidden"></div>

<!-- ══ VICTORY ════════════════════════════════════════════ -->
<div id="scr-victory" class="screen hidden"></div>

<!-- ══ HISTORY ════════════════════════════════════════════ -->
<div id="scr-history" class="screen hidden" style="background:linear-gradient(160deg,#06061a,#12063a)"></div>

</div><!-- game-wrap -->
</div><!-- app -->

<!-- Install banner (Android PWA) -->
<div id="install-banner">
  <span style="font-size:28px">📱</span>
  <div style="flex:1">
    <div style="color:#fff;font-size:13px;font-weight:700">Instalar no celular</div>
    <div style="color:rgba(255,255,255,.6);font-size:11px">Jogue offline como app!</div>
  </div>
  <button onclick="installPWA()" style="background:#a78bfa;border:none;border-radius:10px;color:#fff;padding:8px 14px;font-size:13px;cursor:pointer;font-weight:700">Instalar</button>
  <button onclick="document.getElementById('install-banner').classList.remove('show')" style="background:none;border:none;color:rgba(255,255,255,.5);font-size:20px;cursor:pointer;padding:0 4px">×</button>
</div>

<!-- Landscape warning -->
<div id="landscape-msg">
  <div style="font-size:60px">📱</div>
  <p style="color:#fff;font-size:18px;font-weight:700">Gire o celular</p>
  <p style="color:rgba(255,255,255,.6);font-size:14px">O jogo funciona melhor no modo retrato</p>
</div>

<script>
'use strict';
// ══════════════════════════════════════════════════════════════
// CONSTANTS
// ══════════════════════════════════════════════════════════════
const GW=390,GH=544,LW=3200;
const GRAV=0.62,JUMPV=-14,SPD=4.4,CAMV=0.13;

const SKINS  =["#FDBCB4","#F1C27D","#E8A87C","#C68642","#8D5524","#5c3317"];
const HAIRS  =["#110600","#5c3317","#E8C440","#cc2200","#aaaaaa","#1a4fcc","#cc3399","#ffffff"];
const OUTFITS=["#e74c3c","#2980b9","#27ae60","#8e44ad","#e67e22","#16a085","#c2185b","#f39c12"];

const LEVELS=[
  {id:1,name:"Primavera 🌸",season:"spring",camps:13,time:135,spd:1.0,slip:false,pits:false,desc:"Colete campanhas nas flores!"},
  {id:2,name:"Verão ☀️",   season:"summer",camps:12,time:125,spd:1.1,slip:false,pits:false,desc:"Cuidado com o calor!"},
  {id:3,name:"Outono 🍂",  season:"autumn",camps:15,time:145,spd:1.2,slip:false,pits:false,desc:"Folhas caindo por toda parte!"},
  {id:4,name:"Inverno ❄️", season:"winter",camps:13,time:130,spd:1.15,slip:true, pits:false,desc:"Plataformas escorregadias!"},
  {id:5,name:"Fama ⭐",    season:"fame",  camps:20,time:175,spd:1.3,slip:false,pits:false,desc:"O palco da fama te espera!"},
  {id:6,name:"Noite 🌙",   season:"night", camps:16,time:150,spd:1.4,slip:false,pits:true, desc:"Buracos na escuridão! Cuidado!"},
  {id:7,name:"Chuva 🌧️",   season:"rain",  camps:18,time:160,spd:1.35,slip:true,pits:true, desc:"Chuva e buracos — boa sorte!"},
  {id:8,name:"Festival 🎪",season:"fame",  camps:24,time:200,spd:1.5,slip:false,pits:true, desc:"Festival final! Máxima dificuldade!"},
];

const PLAT_CFG=[
  [[100,400],[230,330],[370,440],[520,280],[680,370],[840,450],[1000,310],[1160,400],[1320,270],[1480,360],[1640,445],[1800,300],[1960,390],[2120,265],[2280,400],[2450,330],[2620,280],[2800,380],[2970,310]],
  [[130,410],[310,330],[500,440],[710,275],[920,365],[1130,450],[1340,300],[1560,400],[1780,260],[2010,350],[2250,440],[2490,295],[2740,380],[2980,260]],
  [[100,390],[220,310],[350,430],[490,260],[640,360],[800,445],[960,300],[1120,395],[1290,260],[1470,345],[1650,440],[1830,295],[2020,380],[2200,255],[2390,400],[2590,335],[2780,285],[2970,370]],
  [[110,400],[280,320],[450,435],[630,270],[820,360],[1020,445],[1220,305],[1420,390],[1630,265],[1840,350],[2060,440],[2280,295],[2510,380],[2740,260],[2980,405]],
  [[90,400],[200,310],[320,420],[450,260],[590,360],[740,445],[900,295],[1070,385],[1250,255],[1440,345],[1640,440],[1840,290],[2050,380],[2260,250],[2480,400],[2710,330],[2950,275],[3100,360]],
  // Nível 6 — Noite: plataformas menores, espaços maiores (buracos no chão)
  [[80,400],[240,330],[420,440],[530,370],[660,300],[780,420],[900,340],[1000,420],[1160,300],[1340,400],[1480,300],[1600,420],[1730,330],[1860,410],[2020,300],[2150,400],[2300,330],[2480,420],[2620,300],[2750,400],[2920,330],[3060,420]],
  // Nível 7 — Chuva: mais estreitas e escorregadias, buracos frequentes
  [[70,410],[250,330],[470,440],[700,270],[940,360],[1200,445],[1440,300],[1700,390],[1960,260],[2230,350],[2510,430],[2790,280],[3060,370]],
  // Nível 8 — Festival: labirinto aéreo, máxima dificuldade
  [[60,405],[200,315],[360,430],[540,265],[730,355],[940,440],[1160,290],[1400,380],[1650,250],[1910,345],[2180,425],[2460,270],[2750,360],[3050,255],[3150,390]],
];
// Pits: {x,w} ranges where ground has gaps — player falls = lose R$150
const PIT_DEFS={
  5:[ // Night: 5 pits (aligned with redesigned platforms)
    {x:610,w:110},{x:1080,w:120},{x:1640,w:110},{x:2400,w:130},{x:2840,w:120}
  ],
  6:[ // Rain: 6 pits, wider
    {x:500,w:160},{x:980,w:180},{x:1560,w:150},{x:2100,w:200},{x:2650,w:170},{x:3000,w:140}
  ],
  7:[ // Festival: 7 pits, very wide
    {x:440,w:180},{x:880,w:200},{x:1380,w:170},{x:1900,w:220},{x:2440,w:190},{x:2960,w:200},{x:3100,w:150}
  ],
};
const MOV_PLAT={
  2:[{ox:1000,y:320,w:110,h:18,dx:1.8,range:180},{ox:2100,y:300,w:100,h:18,dx:-2.0,range:160}],
  3:[{ox:700,y:340,w:100,h:18,dx:2.2,range:200},{ox:1800,y:310,w:110,h:18,dx:-2.4,range:220},{ox:2700,y:300,w:95,h:18,dx:1.6,range:180}],
  5:[{ox:750,y:330,w:85,h:18,dx:2.5,range:190},{ox:1900,y:305,w:80,h:18,dx:-2.8,range:200},{ox:2800,y:315,w:90,h:18,dx:2.0,range:160}],
  6:[{ox:620,y:325,w:80,h:18,dx:3.0,range:180},{ox:1500,y:300,w:75,h:18,dx:-3.2,range:200},{ox:2600,y:310,w:85,h:18,dx:2.6,range:170},{ox:3050,y:320,w:80,h:18,dx:-2.4,range:150}],
  7:[{ox:500,y:320,w:75,h:18,dx:3.5,range:170},{ox:1300,y:295,w:70,h:18,dx:-3.8,range:190},{ox:2200,y:308,w:80,h:18,dx:3.0,range:180},{ox:3000,y:315,w:75,h:18,dx:-2.8,range:160}],
};
const PWUP_CFG={
  time: {icon:"⏰",color:"#3498db",label:"+20s",  desc:"Tempo extra!"},
  speed:{icon:"⚡",color:"#f1c40f",label:"TURBO", desc:"Super velocidade!"},
  magnet:{icon:"🧲",color:"#e74c3c",label:"ÍMÃ",  desc:"Atrai campanhas!"},
};

// ══════════════════════════════════════════════════════════════
// GAME STATE
// ══════════════════════════════════════════════════════════════
let char={name:"Influencer",skin:SKINS[1],hair:HAIRS[0],outfit:OUTFITS[0],gender:"female",hairStyle:"long"};
let lvIdx=0,total=0,lvResults=[];
let gs=null,animId=null,previewId=null,_ctx=null;
let previewTick=0;

// Input state
const keys={l:false,r:false,j:false,_jp:false};
// (arrow buttons — no joystick state needed)
let jumpTouchId=-1;

// ══════════════════════════════════════════════════════════════
// AUDIO
// ══════════════════════════════════════════════════════════════
let audioCtx=null;
function ensureAudio(){
  if(!audioCtx)try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}
  if(audioCtx&&audioCtx.state==="suspended")audioCtx.resume();
}
function tone(freq,type,dur,vol=0.18,f2=null){
  if(!audioCtx)return;
  try{
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.connect(g);g.connect(audioCtx.destination);
    o.type=type;o.frequency.value=freq;
    if(f2)o.frequency.linearRampToValueAtTime(f2,audioCtx.currentTime+dur);
    g.gain.setValueAtTime(vol,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur);
    o.start();o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
const SFX={
  jump:  ()=>tone(380,"sine",.14,.15,520),
  land:  ()=>tone(130,"sine",.1,.12,95),
  pick:  ()=>{tone(660,"sine",.12,.2,880);setTimeout(()=>tone(880,"sine",.1,.18,1100),80);},
  hurt:  ()=>tone(120,"sawtooth",.22,.2,60),
  pwup:  ()=>[440,660,880].forEach((f,i)=>setTimeout(()=>tone(f,"sine",.12,.2,f+220),i*90)),
  combo: ()=>{tone(880,"square",.08,.15);setTimeout(()=>tone(1100,"sine",.08,.18),60);},
  win:   ()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,"sine",.3,.22),i*130)),
};

// ══════════════════════════════════════════════════════════════
// CANVAS SIZING — fills available space
// ══════════════════════════════════════════════════════════════
let scaleX=1,scaleY=1;
function resizeCanvas(){
  const cv=document.getElementById("game-canvas");
  const bar=document.getElementById("ctrl-bar");
  if(!cv||!bar)return;
  const ww=window.innerWidth,wh=window.innerHeight;
  const maxW=Math.min(ww,480);
  const ctrlH=bar.offsetHeight||100;
  const availH=wh-ctrlH;
  // Lock aspect ratio GW:GH — letterbox horizontally if needed
  const ratio=GW/GH;
  let canW=Math.min(maxW,availH*ratio);
  let canH=canW/ratio;
  if(canH>availH){canH=availH;canW=canH*ratio;}
  canW=Math.floor(canW);canH=Math.floor(canH);
  cv.width=GW;cv.height=GH;
  cv.style.width=canW+"px";
  cv.style.height=canH+"px";
  cv.style.display="block";
  cv.style.margin="auto"; // center horizontally
  scaleX=GW/canW;
  scaleY=GH/canH;
  const wrap=document.getElementById("game-wrap");
  wrap.style.width=maxW+"px";
  // Background fill for letterbox areas
  wrap.style.background="#000";
  _ctx=null;
}
window.addEventListener("resize",resizeCanvas);
window.addEventListener("orientationchange",()=>setTimeout(resizeCanvas,200));

// ══════════════════════════════════════════════════════════════
// FULLSCREEN
// ══════════════════════════════════════════════════════════════
function toggleFS(){
  const el=document.getElementById("game-wrap");
  const btn=document.getElementById("fs-btn");
  if(!document.fullscreenElement&&!document.webkitFullscreenElement){
    const req=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen;
    if(req)req.call(el).catch(()=>{});
    btn.textContent="✕";
  } else {
    const ex=document.exitFullscreen||document.webkitExitFullscreen||document.mozCancelFullScreen;
    if(ex)ex.call(document).catch(()=>{});
    btn.textContent="⛶";
  }
}
document.addEventListener("fullscreenchange",()=>setTimeout(resizeCanvas,100));
document.addEventListener("webkitfullscreenchange",()=>setTimeout(resizeCanvas,100));

// ══════════════════════════════════════════════════════════════
// PWA INSTALL
// ══════════════════════════════════════════════════════════════
// (PWA prompt handled by _iPrompt / installApp below)

// ══════════════════════════════════════════════════════════════
// WORLD BUILDERS
// ══════════════════════════════════════════════════════════════
function makePlats(li){
  const pits=PIT_DEFS[li]||[];
  if(pits.length===0){
    // Solid ground
    const ps=[{x:0,y:GH-50,w:LW,h:60,ground:true,ox:0,moving:false}];
    PLAT_CFG[li].forEach(([x,y])=>ps.push({x,y,w:100+((x*7)%60),h:18,ground:false,ox:x,moving:false}));
    (MOV_PLAT[li]||[]).forEach(m=>ps.push({x:m.ox,y:m.y,w:m.w,h:m.h,ground:false,ox:m.ox,moving:true,dx:m.dx,range:m.range,t:0}));
    return ps;
  }
  // Segmented ground with pit gaps
  const ps=[];
  const sortedPits=[...pits].sort((a,b)=>a.x-b.x);
  let cur=0;
  for(const pit of sortedPits){
    if(pit.x>cur) ps.push({x:cur,y:GH-50,w:pit.x-cur,h:60,ground:true,ox:cur,moving:false});
    cur=pit.x+pit.w;
  }
  if(cur<LW) ps.push({x:cur,y:GH-50,w:LW-cur,h:60,ground:true,ox:cur,moving:false});
  PLAT_CFG[li].forEach(([x,y])=>ps.push({x,y,w:100+((x*7)%60),h:18,ground:false,ox:x,moving:false}));
  (MOV_PLAT[li]||[]).forEach(m=>ps.push({x:m.ox,y:m.y,w:m.w,h:m.h,ground:false,ox:m.ox,moving:true,dx:m.dx,range:m.range,t:0}));
  return ps;
}
function makeCamps(plats,n){
  const el=plats.filter(p=>!p.ground);
  if(!el.length)return[];
  const used=new Set();
  return Array.from({length:n},(_,i)=>{
    if(el.length===1)return{id:i,x:el[0].x+el[0].w/2-14,y:el[0].y-42,done:false,bob:i*0.52};
    let idx=Math.round(i*(el.length/n))%el.length;
    let tries=0;
    while(used.has(idx)&&tries<el.length){idx=(idx+1)%el.length;tries++;}
    if(tries>=el.length)used.clear();
    used.add(idx);
    const p=el[idx];
    return{id:i,x:p.x+p.w/2-14,y:p.y-42,done:false,bob:i*0.52};
  });
}
function makePUs(plats,li){
  if(li<1)return[];
  const el=plats.filter(p=>!p.ground);
  if(!el.length)return[];
  const types=["time","speed","magnet"];
  const count=Math.min(3,li+1);
  return Array.from({length:count},(_,i)=>{
    // Safe index clamped to el bounds
    const idx=Math.min(Math.floor(el.length*(0.15+i*0.28)),el.length-1);
    const p=el[idx];
    return{id:i,x:p.x+p.w/2-14,y:p.y-44,type:types[i%3],done:false,bob:i*0.9};
  });
}
function makeEnemies(plats,li){
  if(li<1)return[];
  // Only use floating platforms (not ground) so enemies have bounded patrol
  const el=plats.filter(p=>!p.ground&&p.w>90);
  if(!el.length)return[];
  const cnt=[0,2,3,4,6,5,6,8][li]||0;
  if(!cnt)return[];
  return Array.from({length:Math.min(cnt,el.length)},(_,i)=>{
    const p=el[Math.floor(i*el.length/Math.max(cnt,1))];
    // Clamp patrol width so enemy never walks off-camera for minutes
    const patrolW=Math.min(p.w,320);
    return{x:p.x+20,y:p.y-28,vx:1.3+i*0.25,dir:1,px:p.x,pw:patrolW,stun:0};
  });
}
function initLevel(li){
  const plats=makePlats(li);
  gs={
    p:{x:80,y:GH-50,vx:0,vy:0,gr:false,left:false,wf:0,jcd:0,djump:1,invuln:0},
    plats,camps:makeCamps(plats,LEVELS[li].camps),
    powerups:makePUs(plats,li),enemies:makeEnemies(plats,li),
    particles:[],floatTexts:[],
    col:0,cx:0,hp:3,combo:0,comboT:0,
    shake:0,time:LEVELS[li].time,tacc:0,tick:0,
    eff:{speed:0,magnet:0},
    pitFalls:0,bonusEarned:0,kills:0,stompChain:0,lastStompTime:0,lastSafeX:80,lastSafeY:GH-55,
    win:false,dead:false,paused:false,_wh:false,_dh:false,
  };
}

// ══════════════════════════════════════════════════════════════
// DRAW HELPERS
// ══════════════════════════════════════════════════════════════
function rr(c,x,y,w,h,r,fill,stroke){
  c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,r);
  else{
    c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.arc(x+w-r,y+r,r,-Math.PI/2,0);
    c.lineTo(x+w,y+h-r);c.arc(x+w-r,y+h-r,r,0,Math.PI/2);
    c.lineTo(x+r,y+h);c.arc(x+r,y+h-r,r,Math.PI/2,Math.PI);
    c.lineTo(x,y+r);c.arc(x+r,y+r,r,Math.PI,3*Math.PI/2);c.closePath();
  }
  if(fill){c.fillStyle=fill;c.fill();}
  if(stroke){c.strokeStyle=stroke;c.stroke();}
}

// ══════════════════════════════════════════════════════════════
// BACKGROUND
// ══════════════════════════════════════════════════════════════
function drawBG(c,s,cx,t,shake){
  c.save();
  if(shake>0)c.translate((Math.random()-.5)*shake*5,(Math.random()-.5)*shake*2);
  const SKIES={spring:["#c8f5d0","#78d890"],summer:["#7ec8f0","#3aa8e8"],autumn:["#f5c870","#e08830"],winter:["#d8ecf8","#9abcd8"],fame:["#040414","#0e0428"],night:["#080820","#0e0e3a"],rain:["#2a3040","#1a2030"]};
  const[s1,s2]=SKIES[s];
  let g=c.createLinearGradient(0,0,0,GH*.72);
  g.addColorStop(0,s1);g.addColorStop(1,s2);
  c.fillStyle=g;c.fillRect(0,0,GW,GH);

  if(s==="spring"){
    [[70,48,44],[210,34,38],[350,54,42]].forEach(([bx,by,r])=>{
      const bxo=((bx-cx*.12)%(GW+120)+GW+120)%(GW+120)-60;
      c.fillStyle="rgba(255,255,255,.9)";
      [[0,0,1],[.8,.3,.65],[-.5,.35,.55]].forEach(([dx,dy,sc])=>{c.beginPath();c.arc(bxo+dx*r,by+dy*r,r*sc,0,Math.PI*2);c.fill();});
    });
    c.fillStyle="rgba(80,200,100,.2)";
    for(let h=0;h<5;h++){const hx=((h*220+50-cx*.1)%(GW+300)+GW+300)%(GW+300)-110;c.beginPath();c.arc(hx+130,GH*.72,120,Math.PI,0);c.fill();}
    c.fillStyle="rgba(50,150,65,.35)";c.fillRect(0,GH*.68,GW,GH*.34);
    for(let f=0;f<16;f++){
      const fx=((f*95-cx*.25)%(GW+70)+GW+70)%(GW+70)-35;
      c.fillStyle=["#ff88aa","#ffcc44","#cc44ff","#44ddff","#ff6644"][f%5];
      c.beginPath();c.arc(fx,GH*.68+5,5,0,Math.PI*2);c.fill();
      c.fillStyle="#22aa44";c.fillRect(fx-1,GH*.68+5,2,12);
    }
    const rx=((200-cx*.04)%(GW+400)+GW+400)%(GW+400)-150;
    ["rgba(255,0,0,.12)","rgba(255,150,0,.12)","rgba(255,255,0,.11)","rgba(0,200,0,.11)","rgba(0,100,255,.1)","rgba(150,0,255,.09)"].forEach((col,i)=>{c.strokeStyle=col;c.lineWidth=9;c.beginPath();c.arc(rx,GH*.84,115+i*10,Math.PI,0);c.stroke();});
  } else if(s==="summer"){
    const sx=((290-cx*.04)%(GW+80)+GW+80)%(GW+80)-40;
    let sg=c.createRadialGradient(sx,55,0,sx,55,65);sg.addColorStop(0,"#fff8c0");sg.addColorStop(.7,"#ffcc00");sg.addColorStop(1,"rgba(255,150,0,0)");
    c.fillStyle=sg;c.beginPath();c.arc(sx,55,65,0,Math.PI*2);c.fill();
    c.strokeStyle="rgba(255,200,0,.22)";c.lineWidth=5;
    for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*.007;c.beginPath();c.moveTo(sx+Math.cos(a)*52,55+Math.sin(a)*52);c.lineTo(sx+Math.cos(a)*82,55+Math.sin(a)*82);c.stroke();}
    let og=c.createLinearGradient(0,GH*.62,0,GH);og.addColorStop(0,"rgba(20,120,200,.5)");og.addColorStop(1,"rgba(10,80,160,.7)");
    c.fillStyle=og;c.fillRect(0,GH*.62,GW,GH);
    c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=2;
    for(let w=0;w<5;w++){const wy=GH*.62+w*12+Math.sin(t*.05+w)*3;c.beginPath();for(let x=0;x<GW;x+=4)c.lineTo(x,wy+Math.sin(x*.04+t*.06+w)*3);c.stroke();}
    for(let pt=0;pt<4;pt++){
      const tx=((pt*230+40-cx*.15)%(GW+250)+GW+250)%(GW+250)-80;
      c.fillStyle="rgba(80,50,20,.45)";c.fillRect(tx+28,GH*.44,8,GH*.26);
      c.fillStyle="rgba(40,160,50,.5)";
      [[-40,-25],[0,-36],[40,-25],[-50,-8],[50,-8]].forEach(([lx,ly])=>{c.beginPath();c.ellipse(tx+32+lx,GH*.44+ly,20,8,Math.PI/6*(lx<0?1:-1),0,Math.PI*2);c.fill();});
    }
  } else if(s==="autumn"){
    c.fillStyle="rgba(150,75,25,.2)";
    for(let h=0;h<5;h++){const hx=((h*210+65-cx*.1)%(GW+270)+GW+270)%(GW+270)-95;c.beginPath();c.arc(hx+110,GH*.72,115,Math.PI,0);c.fill();}
    for(let tr=0;tr<6;tr++){
      const tx=((tr*190+55-cx*.14)%(GW+210)+GW+210)%(GW+210)-80;
      c.fillStyle="rgba(100,50,15,.4)";c.fillRect(tx+26,GH*.42,10,GH*.28);
      c.fillStyle=["rgba(210,80,20,.45)","rgba(200,50,10,.45)","rgba(230,150,20,.4)"][tr%3];
      c.beginPath();c.arc(tx+31,GH*.42,38,0,Math.PI*2);c.fill();
    }
    for(let i=0;i<18;i++){
      const lx=((i*137+t*.7+cx*.18)%(GW+40)+GW+40)%(GW+40)-20,ly=(i*89+t*.95)%(GH*.72);
      c.save();c.translate(lx,ly);c.rotate(t*.03+i*.5);
      c.fillStyle=["#e67e22","#d35400","#c0392b","#f39c12","#e74c3c"][i%5];
      c.beginPath();c.ellipse(0,0,8,5,0,0,Math.PI*2);c.fill();c.restore();
    }
  } else if(s==="winter"){
    c.fillStyle="rgba(180,215,245,.32)";
    for(let m=0;m<4;m++){
      const mx=((m*230+60-cx*.09)%(GW+280)+GW+280)%(GW+280)-100;
      c.beginPath();c.moveTo(mx+130,GH*.72);c.lineTo(mx,GH*.24);c.lineTo(mx+260,GH*.72);c.fill();
      c.fillStyle="rgba(255,255,255,.62)";c.beginPath();c.moveTo(mx+130,GH*.24);c.lineTo(mx+90,GH*.38);c.lineTo(mx+170,GH*.38);c.fill();
      c.fillStyle="rgba(180,215,245,.32)";
    }
    for(let i=0;i<32;i++){
      const sx2=((i*97+t*.32+cx*.1)%(GW+20)+GW+20)%(GW+20)-10,sy2=(i*71+t*.6)%(GH*.78);
      c.fillStyle=`rgba(255,255,255,${.35+.55*(i%2)})`;c.beginPath();c.arc(sx2,sy2,2.5+(i%3)*.8,0,Math.PI*2);c.fill();
    }
    let ig=c.createLinearGradient(0,GH*.65,0,GH);ig.addColorStop(0,"rgba(200,230,255,.1)");ig.addColorStop(1,"rgba(150,200,240,.25)");
    c.fillStyle=ig;c.fillRect(0,GH*.65,GW,GH*.35);
  } else if(s==="fame"||s==="festival"){
    for(let i=0;i<44;i++){const al=.2+.8*Math.abs(Math.sin(t*.045+i*.7));c.fillStyle=`rgba(255,255,200,${al})`;c.beginPath();c.arc((i*127+30)%GW,(i*83+10)%(GH*.58),1.5+(i%3)*1.2,0,Math.PI*2);c.fill();}
    ["rgba(255,0,200,.07)","rgba(0,200,255,.07)","rgba(255,200,0,.06)"].forEach((lc,i)=>{const lx2=GW*(.2+i*.3),la=Math.sin(t*.04+i*2)*.4;c.strokeStyle=lc;c.lineWidth=20;c.beginPath();c.moveTo(lx2,GH);c.lineTo(lx2+Math.cos(la)*320,GH-540);c.stroke();});
    [[0,80,52],[60,110,38],[120,70,46],[180,130,44],[240,90,50],[300,145,42],[350,85,48],[400,115,40]].forEach(([bx,bh,bw],i)=>{
      const bxo=((bx-cx*.1)%(GW+500)+GW+500)%(GW+500)-80;
      c.fillStyle="rgba(18,4,40,.82)";c.fillRect(bxo,GH*.68-bh,bw,bh);
      for(let wy=12;wy<bh-10;wy+=14)for(let wx=5;wx<bw-8;wx+=12)
        if(Math.abs(Math.sin(t*.1+i*3+wy+wx))>.5){c.fillStyle=`rgba(255,220,80,${.4+.4*Math.abs(Math.sin(t*.08+i+wy))})`;c.fillRect(bxo+wx,GH*.68-bh+wy,5,5);}
    });
  } else if(s==="night"){
    // Moon (single radial gradient — cheap)
    const mx=((260-cx*.03)%(GW+80)+GW+80)%(GW+80)-40;
    let mg=c.createRadialGradient(mx,58,4,mx,58,52);
    mg.addColorStop(0,"#fffff0");mg.addColorStop(.55,"#e8e080");mg.addColorStop(1,"rgba(220,210,100,0)");
    c.fillStyle=mg;c.beginPath();c.arc(mx,58,52,0,Math.PI*2);c.fill();
    c.fillStyle="rgba(8,8,32,.52)";c.beginPath();c.arc(mx+20,50,40,0,Math.PI*2);c.fill();

    // Stars — batched by size to minimise state changes (no template literals)
    const tSin=Math.sin(t*.06); // pre-computed
    // Small stars (radius ~1)
    c.fillStyle="rgba(255,255,225,.55)";c.beginPath();
    for(let i=0;i<20;i++){
      const sx=((i*157+30-cx*.02)%(GW+20)+GW+20)%(GW+20)-10;
      const sy=(i*83+8)%(GH*.55);
      c.moveTo(sx+1,sy);c.arc(sx,sy,1,0,Math.PI*2);
    }
    c.fill();
    // Medium stars (radius ~1.8) with twinkle
    const twinkle=.5+.4*Math.abs(tSin);
    c.fillStyle=`rgba(255,255,215,${twinkle})`;c.beginPath();
    for(let i=20;i<34;i++){
      const sx=((i*173+50-cx*.015)%(GW+20)+GW+20)%(GW+20)-10;
      const sy=(i*71+15)%(GH*.50);
      c.moveTo(sx+1.8,sy);c.arc(sx,sy,1.8,0,Math.PI*2);
    }
    c.fill();
    // Large stars (radius ~2.5) bright twinkle
    const twinkle2=.6+.4*Math.abs(Math.sin(t*.09));
    c.fillStyle=`rgba(255,255,200,${twinkle2})`;c.beginPath();
    for(let i=34;i<40;i++){
      const sx=((i*211+80-cx*.01)%(GW+20)+GW+20)%(GW+20)-10;
      const sy=(i*67+20)%(GH*.45);
      c.moveTo(sx+2.5,sy);c.arc(sx,sy,2.5,0,Math.PI*2);
    }
    c.fill();

    // City silhouette — pre-compute sin once, no per-pixel trig
    const wLit=Math.abs(Math.sin(t*.05))>.3;
    const wBright=Math.abs(Math.sin(t*.08));
    c.fillStyle="rgba(255,120,0,.14)";c.fillRect(0,GH*.64,GW,3);
    for(let b=0;b<14;b++){ // reduced from 18 to 14
      const bx=((b*155+20-cx*.08)%(GW+180)+GW+180)%(GW+180)-60;
      const bh=22+b%5*9, bw=20+b%4*4;
      c.fillStyle="rgba(18,8,44,.85)";c.fillRect(bx,GH*.64-bh,bw,bh);
      if(wLit){
        c.fillStyle=`rgba(255,210,80,${.28+.25*wBright})`;
        c.fillRect(bx+3,GH*.64-bh+6,4,4);
        if(bh>35) c.fillRect(bx+3,GH*.64-bh+18,4,4);
      }
    }

    // Ground fog (single gradient, pre-computed)
    let fg=c.createLinearGradient(0,GH*.70,0,GH);
    fg.addColorStop(0,"rgba(15,15,50,0)");fg.addColorStop(.6,"rgba(15,15,50,.2)");fg.addColorStop(1,"rgba(15,15,50,.5)");
    c.fillStyle=fg;c.fillRect(0,GH*.70,GW,GH*.30);

    // Pit abyss glow — gradient created ONCE and reused for all pits
    const _pitG=c.createLinearGradient(0,GH*.72,0,GH);
    _pitG.addColorStop(0,"rgba(80,0,160,0)");
    _pitG.addColorStop(.5,"rgba(60,0,120,.35)");
    _pitG.addColorStop(1,"rgba(40,0,100,.7)");
    const _edgeCol="rgba(120,50,255,.22)";
    (PIT_DEFS[5]||[]).forEach(pit=>{
      const px2=pit.x-cx;
      if(px2+pit.w<-10||px2>GW+10)return;
      c.fillStyle=_pitG;c.fillRect(px2,GH*.72,pit.w,GH*.28);
      c.fillStyle=_edgeCol;
      c.fillRect(px2,GH*.72,2,GH*.28);
      c.fillRect(px2+pit.w-2,GH*.72,2,GH*.28);
    });
  } else if(s==="rain"){
    // Dark storm sky already set via gradient
    // Rain streaks — batched into single path (no per-streak stroke call)
    c.strokeStyle="rgba(150,180,220,.32)";c.lineWidth=1.1;
    c.beginPath();
    for(let i=0;i<30;i++){
      const rx=((i*87+t*4.5-cx*.05)%(GW+60)+GW+60)%(GW+60)-30;
      const ry=((i*73+t*5)%GH);
      c.moveTo(rx,ry);c.lineTo(rx-3,ry+15);
    }
    c.stroke(); // one stroke call for all 30 streaks
    // Rain splashes on platforms (visual — drawn on ground level)
    c.fillStyle="rgba(180,210,255,.18)";
    for(let i=0;i<12;i++){
      const rx2=((i*123+t*3-cx*.1)%(GW+40)+GW+40)%(GW+40)-20;
      c.beginPath();c.ellipse(rx2,GH-52,3+i%3,1,0,0,Math.PI*2);c.fill();
    }
    // Lightning flash (occasional)
    if(Math.sin(t*.018)*Math.sin(t*.031)>.92){
      c.fillStyle="rgba(200,220,255,.08)";c.fillRect(0,0,GW,GH);
      const lx2=((Math.floor(t/40)*97)%GW);
      c.strokeStyle="rgba(200,220,255,.6)";c.lineWidth=2;
      c.beginPath();c.moveTo(lx2,0);c.lineTo(lx2+15,GH*.3);c.lineTo(lx2-8,GH*.5);c.lineTo(lx2+10,GH*.75);c.stroke();
    }
    // Puddles on ground
    for(let i=0;i<8;i++){
      const ux=((i*167-cx*.15)%(GW+100)+GW+100)%(GW+100)-50;
      c.fillStyle="rgba(100,140,180,.22)";
      c.beginPath();c.ellipse(ux,GH-52,20+i%4*8,4,0,0,Math.PI*2);c.fill();
    }
    // Pit darkness for rain pits
    const _rPitG=c.createLinearGradient(0,GH*.72,0,GH);
    _rPitG.addColorStop(0,"rgba(0,30,80,0)");
    _rPitG.addColorStop(.5,"rgba(0,20,60,.4)");
    _rPitG.addColorStop(1,"rgba(0,10,50,.75)");
    (PIT_DEFS[6]||[]).forEach(pit=>{
      const px2=pit.x-cx;
      if(px2+pit.w<-10||px2>GW+10)return;
      c.fillStyle=_rPitG;c.fillRect(px2,GH*.72,pit.w,GH*.28);
    });
  }
  c.restore();
}

// ══════════════════════════════════════════════════════════════
// PLATFORMS
// ══════════════════════════════════════════════════════════════
function drawPlat(c,p,s,cx){
  const px=p.x-cx;
  if(px+p.w<-10||px>GW+10)return;
  const C={spring:["#44bb66","#228844"],summer:["#2288cc","#1166aa"],autumn:["#cc4422","#993311"],winter:["#5599cc","#336699"],fame:["#ddaa00","#aa7700"],night:["#4433aa","#2a1e88"],rain:["#336699","#1e4466"]}[s]||["#44bb66","#228844"];
  if(p.ground){
    let gg=c.createLinearGradient(0,p.y,0,p.y+p.h);gg.addColorStop(0,C[0]);gg.addColorStop(.35,C[1]);gg.addColorStop(1,"rgba(0,0,0,.5)");
    c.fillStyle=gg;c.fillRect(px,p.y,p.w,p.h);c.fillStyle="rgba(255,255,255,.18)";c.fillRect(px,p.y,p.w,3);
    if(s==="winter"){c.fillStyle="rgba(255,255,255,.72)";c.fillRect(px,p.y,p.w,7);for(let sl=0;sl<Math.floor(p.w/45);sl++){c.fillStyle="rgba(255,255,255,.5)";c.beginPath();c.arc(px+sl*45+20,p.y,14,Math.PI,0);c.fill();}}
    if(s==="spring"){c.font="10px Arial";c.textAlign="left";for(let f=0;f<Math.floor(p.w/38);f++)c.fillText(["🌸","🌺","🌼"][f%3],px+f*38+5,p.y+2);}
    if(s==="night"){c.fillStyle="rgba(80,60,180,.35)";c.fillRect(px,p.y,p.w,3);c.fillStyle="rgba(255,255,200,.06)";c.fillRect(px,p.y,p.w,3);}
    if(s==="rain"){c.fillStyle="rgba(60,100,160,.45)";c.fillRect(px,p.y,p.w,3);c.fillStyle="rgba(150,200,255,.12)";c.fillRect(px,p.y,p.w,2);}
    return;
  }
  rr(c,px,p.y,p.w,p.h,5,C[0],null);rr(c,px,p.y+p.h*.45,p.w,p.h*.55,5,C[1],null);
  c.fillStyle="rgba(255,255,255,.22)";c.fillRect(px+4,p.y,p.w-8,2);
  if(s==="winter"){rr(c,px,p.y-4,p.w,7,3,"rgba(230,245,255,.88)",null);c.fillStyle="rgba(255,255,255,.4)";c.fillRect(px+5,p.y-3,22,2);}
  if(s==="autumn"){c.font="9px Arial";c.textAlign="left";c.fillText("🍂",px+2,p.y-1);c.fillText("🍁",px+p.w-17,p.y-1);}
  if(s==="fame"){c.strokeStyle="rgba(255,215,0,.4)";c.lineWidth=1;c.setLineDash([4,4]);c.strokeRect(px+1,p.y+1,p.w-2,p.h-2);c.setLineDash([]);}
  if(s==="night"){c.strokeStyle="rgba(120,100,255,.4)";c.lineWidth=1;c.setLineDash([5,5]);c.strokeRect(px+1,p.y+1,p.w-2,p.h-2);c.setLineDash([]);c.fillStyle="rgba(200,180,255,.15)";c.fillRect(px+4,p.y,p.w-8,2);}
  if(s==="rain"){c.fillStyle="rgba(100,160,220,.3)";c.fillRect(px,p.y,p.w,3);}
  if(p.moving){c.fillStyle="rgba(255,255,255,.15)";for(let i=0;i<3;i++)c.fillRect(px+12+i*16,p.y+6,8,3);}
}

// ══════════════════════════════════════════════════════════════
// CAMPAIGNS
// ══════════════════════════════════════════════════════════════
function drawCamp(c,camp,cx,t){
  if(camp.done)return;
  const bx=camp.x-cx+14,by=camp.y+Math.sin(t*.07+camp.bob)*5;
  let grd=c.createRadialGradient(bx,by+16,0,bx,by+16,32);grd.addColorStop(0,"rgba(255,215,0,.35)");grd.addColorStop(1,"rgba(255,215,0,0)");
  c.fillStyle=grd;c.beginPath();c.arc(bx,by+16,32,0,Math.PI*2);c.fill();
  rr(c,bx-11,by,22,32,4,"#1a1a2e",null);c.fillStyle="#3a86ff";c.fillRect(bx-8,by+4,16,20);
  c.fillStyle="#ff6b6b";c.fillRect(bx-5,by+7,10,6);c.fillStyle="#ffd166";c.fillRect(bx-5,by+15,6,3);
  c.fillStyle="rgba(255,255,255,.4)";c.fillRect(bx+3,by+15,4,3);
  c.fillStyle="#555";c.beginPath();c.arc(bx,by+2,2,0,Math.PI*2);c.fill();
  c.fillStyle="#888";c.beginPath();c.arc(bx,by+30,2,0,Math.PI*2);c.fill();
  c.fillStyle=`rgba(255,220,50,${.5+.5*Math.sin(t*.14+camp.bob)})`;c.font="13px Arial";c.textAlign="center";c.fillText("✦",bx,by-5);
  c.fillStyle="#2ecc71";c.font="bold 9px Arial";c.fillText("R$150",bx,by+46);c.textAlign="left";
}

// ══════════════════════════════════════════════════════════════
// POWER-UPS
// ══════════════════════════════════════════════════════════════
function drawPU(c,pu,cx,t){
  if(pu.done)return;
  const px=pu.x-cx+14,py=pu.y+Math.sin(t*.09+pu.bob)*6,pw=PWUP_CFG[pu.type];
  let grd=c.createRadialGradient(px,py+13,0,px,py+13,28);grd.addColorStop(0,pw.color+"55");grd.addColorStop(1,pw.color+"00");
  c.fillStyle=grd;c.beginPath();c.arc(px,py+13,28,0,Math.PI*2);c.fill();
  rr(c,px-13,py,26,26,8,pw.color,null);c.fillStyle="rgba(255,255,255,.2)";c.fillRect(px-10,py+2,20,3);
  c.font="14px Arial";c.textAlign="center";c.fillText(pw.icon,px,py+19);
  c.fillStyle="#fff";c.font="bold 8px Arial";c.fillText(pw.label,px,py+35);c.textAlign="left";
}

// ══════════════════════════════════════════════════════════════
// ENEMIES
// ══════════════════════════════════════════════════════════════
function drawEnemy(c,en,cx,t){
  const ex=en.x-cx;
  // Off-screen cull (also for dying enemies)
  if(ex+40<-10||ex-10>GW+10){return;}
  const ey=en.y,stun=en.stun>0;
  c.save();
  // Dying animation: spin + shrink + fade
  if(en.dying){
    const p=Math.min(1,(en.dyingT||0)/40);
    c.globalAlpha=Math.max(0,1-p);
    c.translate(ex+12,ey+14-p*28);
    c.rotate(p*Math.PI*2.5);
    c.scale(Math.max(0.01,1-p*0.9),Math.max(0.01,1-p*0.9));
  } else {
    c.translate(ex+12,ey+14);if(en.dir<0)c.scale(-1,1);
  }
  rr(c,-10,-10,20,20,4,"#2c3e50",null);c.fillStyle=stun?"#8e44ad":"#e74c3c";c.fillRect(-8,-8,16,14);
  rr(c,-6,-4,12,10,2,"#34495e",null);c.fillStyle="#7f8c8d";c.beginPath();c.arc(0,0,5,0,Math.PI*2);c.fill();
  c.fillStyle="#bdc3c7";c.beginPath();c.arc(0,0,3,0,Math.PI*2);c.fill();
  if(!stun&&Math.abs(Math.sin(t*.18))>.9){c.fillStyle="rgba(255,255,200,.65)";c.beginPath();c.arc(10,-6,9,0,Math.PI*2);c.fill();}
  if(stun)for(let i=0;i<3;i++){const sa=t*.1+i*2.1,sr=15;c.fillStyle="#f1c40f";c.font="10px Arial";c.textAlign="center";c.fillText("★",Math.cos(sa)*sr,Math.sin(sa)*sr-16);}
  c.textAlign="left";c.restore();
}

// ══════════════════════════════════════════════════════════════
// CHARACTER
// ══════════════════════════════════════════════════════════════
function drawChar(c,px,py,ch,left,wf,jump,hp,boost,tick){
  const sk=ch.skin, hr=ch.hair, oc=ch.outfit, gd=ch.gender;
  const hs=ch.hairStyle||'long'; // hair style: long|short|wavy|ponytail

  // Depth-shade helper
  function dk(hex,f){
    const h=hex.replace('#','');
    return `rgb(${Math.round(parseInt(h.slice(0,2),16)*f)},${Math.round(parseInt(h.slice(2,4),16)*f)},${Math.round(parseInt(h.slice(4,6),16)*f)})`;
  }
  const ocD=dk(oc,0.62), skD=dk(sk,0.76), hrD=dk(hr,0.75);

  // Idle breathing
  const idle=jump?0:Math.max(0,1-Math.abs(Math.sin(wf*.25))*3)*1.5;
  const idleY=idle*Math.sin((tick||0)*.055);

  // Swing angles
  const sw=Math.sin(wf*.26);
  const ls=jump?.52:sw*.42;
  const as2=jump?.68:sw*.46;

  c.save();
  c.translate(px, py+idleY);
  if(left) c.scale(-1,1);

  // Boost aura
  if(boost>0){
    let ba=c.createRadialGradient(0,-28,0,0,-28,38);
    ba.addColorStop(0,'rgba(255,200,0,.42)');ba.addColorStop(1,'rgba(255,200,0,0)');
    c.fillStyle=ba;c.beginPath();c.arc(0,-28,38,0,Math.PI*2);c.fill();
  }

  // Ground shadow
  const shSz=jump?8:13;
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,5,shSz,3,0,0,Math.PI*2);c.fill();

  // ── BACK LEG ────────────────────────────────────────────────
  c.save();c.translate(5,-3);c.rotate(-ls);
  // Thigh
  c.fillStyle=ocD;c.beginPath();c.roundRect?c.roundRect(-4,-16,8,10,2):c.fillRect(-4,-16,8,10);c.fill();
  // Shin
  c.fillStyle=dk(oc,0.55);c.fillRect(-3,-6,6,8);
  // Shoe
  const shoeGrad=c.createLinearGradient(-5,0,6,0);
  shoeGrad.addColorStop(0,'#1a1a1a');shoeGrad.addColorStop(1,'#333');
  c.fillStyle=shoeGrad;c.beginPath();
  c.moveTo(-5,0);c.lineTo(-5,9);c.lineTo(5,9);c.lineTo(7,6);c.lineTo(7,0);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-4,1,5,2);
  c.restore();

  // ── BACK ARM ────────────────────────────────────────────────
  c.save();c.translate(11,-28);c.rotate(as2);
  // Upper arm
  c.fillStyle=skD;
  c.beginPath();c.moveTo(-3,0);c.quadraticCurveTo(-5,8,-4,16);c.quadraticCurveTo(4,16,5,8);c.quadraticCurveTo(3,0,0,0);c.closePath();c.fill();
  c.restore();

  // ── BODY ────────────────────────────────────────────────────
  // Torso base
  const bodyGrad=c.createLinearGradient(-11,-36,11,-13);
  bodyGrad.addColorStop(0,oc);bodyGrad.addColorStop(1,ocD);
  if(c.roundRect){c.beginPath();c.roundRect(-11,-36,22,23,5);c.fillStyle=bodyGrad;c.fill();}
  else{c.fillStyle=bodyGrad;c.fillRect(-11,-36,22,23);}
  // Side depth stripe
  c.fillStyle=dk(oc,0.52);
  if(c.roundRect){c.beginPath();c.roundRect(5,-36,6,23,[0,5,3,0]);c.fill();}
  else c.fillRect(5,-36,6,23);
  // Shirt collar/neckline
  c.fillStyle=sk;
  c.beginPath();c.moveTo(-6,-36);c.quadraticCurveTo(0,-33,6,-36);c.lineTo(5,-36);c.quadraticCurveTo(0,-34,-5,-36);c.closePath();c.fill();
  // Shirt logo star
  c.fillStyle='rgba(255,255,255,.3)';c.font='bold 9px Arial';c.textAlign='center';c.fillText('★',0,-24);c.textAlign='left';
  // Belt line
  c.strokeStyle=dk(oc,0.42);c.lineWidth=1.5;
  c.beginPath();c.moveTo(-11,-16);c.lineTo(11,-16);c.stroke();
  // Belt buckle
  c.fillStyle='rgba(255,215,0,.6)';c.fillRect(-2.5,-17.5,5,3);

  // ── FRONT LEG ───────────────────────────────────────────────
  c.save();c.translate(-5,-3);c.rotate(ls);
  const lgGrad=c.createLinearGradient(-4,-16,4,0);
  lgGrad.addColorStop(0,oc);lgGrad.addColorStop(1,ocD);
  // Thigh
  c.fillStyle=lgGrad;c.beginPath();
  if(c.roundRect)c.roundRect(-4,-16,8,10,2);else c.rect(-4,-16,8,10);c.fill();
  // Shin
  c.fillStyle=dk(oc,0.72);c.fillRect(-3,-6,6,8);
  // Shoe front
  const sfGrad=c.createLinearGradient(-5,0,7,0);
  sfGrad.addColorStop(0,'#252525');sfGrad.addColorStop(1,'#444');
  c.fillStyle=sfGrad;c.beginPath();
  c.moveTo(-5,0);c.lineTo(-5,9);c.lineTo(5,9);c.lineTo(7,6);c.lineTo(7,0);c.closePath();c.fill();
  // Shoe shine
  c.fillStyle='rgba(255,255,255,.16)';c.fillRect(-4,1,5,2);
  c.restore();

  // ── FRONT ARM + PHONE ───────────────────────────────────────
  c.save();c.translate(-11,-28);c.rotate(-as2);
  // Upper arm
  c.fillStyle=sk;
  c.beginPath();c.moveTo(-3,0);c.quadraticCurveTo(-5,8,-4,16);c.quadraticCurveTo(4,16,5,8);c.quadraticCurveTo(3,0,0,0);c.closePath();c.fill();
  // Forearm
  c.fillStyle=dk(sk,0.88);c.fillRect(-3,8,6,9);
  // Phone
  if(!jump){
    // Phone body
    c.fillStyle='#1a1a2e';
    c.beginPath();if(c.roundRect)c.roundRect(-13,4,11,15,3);else c.rect(-13,4,11,15);c.fill();
    // Screen
    c.fillStyle='#3a86ff';c.fillRect(-12,5,9,11);
    // Screen content — photo thumbnail
    c.fillStyle='rgba(255,100,100,.8)';c.fillRect(-11.5,5.5,8,5);
    // Likes bar
    c.fillStyle='rgba(255,255,255,.3)';c.fillRect(-11.5,11.5,5,1.5);
    c.fillStyle='#2ecc71';c.fillRect(-11.5,11.5,3,1.5);
    // Screen glare
    c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-12,5,3.5,2);
    // Camera notch
    c.fillStyle='#333';c.beginPath();c.arc(-7.5,5,1.2,0,Math.PI*2);c.fill();
    // Home bar
    c.fillStyle='rgba(255,255,255,.4)';c.fillRect(-11,-9.5,8,1.5);
  }
  c.restore();

  // ── NECK ────────────────────────────────────────────────────
  c.fillStyle=sk;c.fillRect(-3,-40,6,5);
  // Neck shadow
  c.fillStyle='rgba(0,0,0,.1)';c.fillRect(1,-40,2,5);

  // ╔══════════════════════════════════════════════════════════╗
  // ROSTO FEMININO
  // ╚══════════════════════════════════════════════════════════╝
  if(gd==='female'){

    // ── Cabeça feminina: oval delicada, mais alta ────────────
    c.fillStyle=sk;
    c.beginPath();
    c.moveTo(0,-38);
    c.bezierCurveTo(14,-38, 14,-50, 14,-53);  // direita superior
    c.bezierCurveTo(14,-64,  6,-66,  0,-66);  // topo
    c.bezierCurveTo(-6,-66,-14,-64,-14,-53);  // esquerda superior
    c.bezierCurveTo(-14,-50,-14,-38,  0,-38); // base/queixo
    c.closePath();c.fill();
    // Maçã do rosto sutil
    c.fillStyle='rgba(0,0,0,.06)';
    c.beginPath();c.ellipse(7,-50,6,9,0.15,0,Math.PI*2);c.fill();

    // ── Cabelo feminino — 4 estilos ─────────────────────────
    c.fillStyle=hr;
    // Topo do cabelo (comum a todos)
    c.beginPath();
    c.moveTo(-14,-53);
    c.bezierCurveTo(-15,-60,-12,-68,-6,-70);
    c.bezierCurveTo(-3,-72, 3,-72, 6,-70);
    c.bezierCurveTo(12,-68,15,-60,14,-53);
    c.bezierCurveTo(8,-57, -8,-57,-14,-53);
    c.closePath();c.fill();

    if(hs==='long'){
      // LONGO: mechas que descem até os quadris
      c.fillStyle=hr;
      // Mecha esquerda
      c.beginPath();c.moveTo(-14,-54);
      c.bezierCurveTo(-18,-48,-20,-38,-18,-25);
      c.bezierCurveTo(-16,-12,-14,-5,-12,-2);
      c.bezierCurveTo(-10,-4,-8,-10,-8,-20);
      c.bezierCurveTo(-9,-35,-10,-46,-11,-54);
      c.closePath();c.fill();
      // Mecha direita
      c.beginPath();c.moveTo(14,-54);
      c.bezierCurveTo(18,-48,20,-38,18,-25);
      c.bezierCurveTo(16,-12,14,-5,12,-2);
      c.bezierCurveTo(10,-4,8,-10,8,-20);
      c.bezierCurveTo(9,-35,10,-46,11,-54);
      c.closePath();c.fill();
      // Camada interna (mais escura para profundidade)
      c.fillStyle=hrD;
      c.beginPath();c.moveTo(-9,-54);
      c.bezierCurveTo(-11,-46,-11,-35,-10,-20);
      c.bezierCurveTo(-9,-10,-8,-4,-8,-2);
      c.bezierCurveTo(-6,-3,-5,-8,-5,-18);
      c.bezierCurveTo(-5,-33,-6,-46,-7,-54);
      c.closePath();c.fill();
      c.beginPath();c.moveTo(9,-54);
      c.bezierCurveTo(11,-46,11,-35,10,-20);
      c.bezierCurveTo(9,-10,8,-4,8,-2);
      c.bezierCurveTo(6,-3,5,-8,5,-18);
      c.bezierCurveTo(5,-33,6,-46,7,-54);
      c.closePath();c.fill();
      // Franja suave
      c.fillStyle=hr;
      c.beginPath();c.moveTo(-12,-63);c.bezierCurveTo(-8,-58,-4,-56,0,-56);c.bezierCurveTo(4,-56,8,-58,12,-63);c.bezierCurveTo(8,-60,4,-58,0,-58);c.bezierCurveTo(-4,-58,-8,-60,-12,-63);c.closePath();c.fill();

    } else if(hs==='short'){
      // CURTO: bob chanel até o queixo
      c.fillStyle=hr;
      // Lateral esquerda — para junto à cabeça
      c.beginPath();c.moveTo(-14,-54);
      c.bezierCurveTo(-17,-48,-17,-42,-16,-38);
      c.bezierCurveTo(-14,-36,-12,-36,-11,-38);
      c.bezierCurveTo(-11,-44,-11,-50,-11,-54);
      c.closePath();c.fill();
      // Lateral direita
      c.beginPath();c.moveTo(14,-54);
      c.bezierCurveTo(17,-48,17,-42,16,-38);
      c.bezierCurveTo(14,-36,12,-36,11,-38);
      c.bezierCurveTo(11,-44,11,-50,11,-54);
      c.closePath();c.fill();
      // Base do bob (linha reta na mandíbula)
      c.beginPath();c.moveTo(-16,-38);
      c.bezierCurveTo(-14,-37,-8,-37,0,-37);
      c.bezierCurveTo(8,-37,14,-37,16,-38);
      c.bezierCurveTo(14,-39,8,-40,0,-40);
      c.bezierCurveTo(-8,-40,-14,-39,-16,-38);
      c.closePath();c.fill();
      // Franja lateral
      c.fillStyle=hrD;
      c.beginPath();c.moveTo(-12,-63);c.bezierCurveTo(-10,-60,-7,-57,-5,-55);c.quadraticCurveTo(-4,-54,-3,-55);c.bezierCurveTo(-4,-57,-8,-62,-10,-65);c.closePath();c.fill();

    } else if(hs==='wavy'){
      // ONDULADO: cabelo longo com ondas pronunciadas
      c.fillStyle=hr;
      // Mecha esquerda ondulada
      c.beginPath();c.moveTo(-14,-54);
      c.bezierCurveTo(-20,-46,-16,-36,-20,-26);
      c.bezierCurveTo(-22,-18,-16,-10,-20,-2);
      c.bezierCurveTo(-18,-4,-16,-10,-12,-18);
      c.bezierCurveTo(-16,-28,-12,-38,-8,-48);
      c.bezierCurveTo(-10,-52,-12,-54,-14,-54);
      c.closePath();c.fill();
      c.fillStyle=hrD;
      // Onda interna esquerda
      c.beginPath();c.moveTo(-9,-52);
      c.bezierCurveTo(-14,-44,-10,-34,-14,-24);
      c.bezierCurveTo(-16,-16,-12,-8,-14,-2);
      c.bezierCurveTo(-12,-3,-10,-8,-8,-16);
      c.bezierCurveTo(-10,-26,-7,-36,-6,-48);
      c.closePath();c.fill();
      c.fillStyle=hr;
      // Mecha direita ondulada
      c.beginPath();c.moveTo(14,-54);
      c.bezierCurveTo(20,-46,16,-36,20,-26);
      c.bezierCurveTo(22,-18,16,-10,20,-2);
      c.bezierCurveTo(18,-4,16,-10,12,-18);
      c.bezierCurveTo(16,-28,12,-38,8,-48);
      c.bezierCurveTo(10,-52,12,-54,14,-54);
      c.closePath();c.fill();
      c.fillStyle=hrD;
      c.beginPath();c.moveTo(9,-52);
      c.bezierCurveTo(14,-44,10,-34,14,-24);
      c.bezierCurveTo(16,-16,12,-8,14,-2);
      c.bezierCurveTo(12,-3,10,-8,8,-16);
      c.bezierCurveTo(10,-26,7,-36,6,-48);
      c.closePath();c.fill();

    } else if(hs==='ponytail'){
      // RABO DE CAVALO: cabelo preso atrás
      c.fillStyle=hr;
      // Laterais presas junto à cabeça
      c.beginPath();c.moveTo(-14,-54);c.bezierCurveTo(-15,-48,-14,-44,-13,-40);c.bezierCurveTo(-11,-40,-10,-43,-10,-48);c.bezierCurveTo(-10,-52,-11,-54,-14,-54);c.closePath();c.fill();
      c.beginPath();c.moveTo(14,-54);c.bezierCurveTo(15,-48,14,-44,13,-40);c.bezierCurveTo(11,-40,10,-43,10,-48);c.bezierCurveTo(10,-52,11,-54,14,-54);c.closePath();c.fill();
      // Rabo de cavalo atrás (espelhado, visível no lado esquerdo)
      c.fillStyle=hr;
      c.beginPath();c.moveTo(9,-62);
      c.bezierCurveTo(16,-60,20,-52,18,-42);
      c.bezierCurveTo(16,-32,14,-20,16,-10);
      c.bezierCurveTo(17,-6,16,-2,14,0);
      c.bezierCurveTo(12,-1,11,-5,10,-10);
      c.bezierCurveTo(8,-20,10,-32,10,-42);
      c.bezierCurveTo(10,-52,9,-58,9,-62);
      c.closePath();c.fill();
      // Elástico/amarrado
      c.fillStyle='rgba(220,60,120,.85)';
      c.beginPath();c.arc(9,-62,3.5,0,Math.PI*2);c.fill();
      c.fillStyle='rgba(255,180,200,.7)';
      c.beginPath();c.arc(9,-62,1.5,0,Math.PI*2);c.fill();
      // Franja
      c.fillStyle=hr;
      c.beginPath();c.moveTo(-12,-63);c.bezierCurveTo(-8,-59,-4,-57,0,-57);c.bezierCurveTo(4,-57,8,-59,12,-63);c.bezierCurveTo(8,-61,4,-59,0,-59);c.bezierCurveTo(-4,-59,-8,-61,-12,-63);c.closePath();c.fill();
    }

    // Brilho do cabelo (comum)
    c.fillStyle='rgba(255,255,255,.22)';
    c.beginPath();c.ellipse(-2,-67,4,2.5,0.35,0,Math.PI*2);c.fill();

    // ── Olhos femininos — grandes com curva anatômica ────────
    // Branco do olho (formato amendoado)
    c.fillStyle='white';
    c.beginPath();
    c.moveTo(-9,-52);c.quadraticCurveTo(-5.5,-55,-2,-52);c.quadraticCurveTo(-5.5,-49,-9,-52);c.closePath();c.fill();
    c.beginPath();
    c.moveTo(2,-52);c.quadraticCurveTo(5.5,-55,9,-52);c.quadraticCurveTo(5.5,-49,2,-52);c.closePath();c.fill();
    // Íris roxa/azul
    const irisF=hp<2?'#880000':'#4a2080';
    c.fillStyle=irisF;
    c.beginPath();c.ellipse(-5.5,-52,2.6,2.9,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 5.5,-52,2.6,2.9,0,0,Math.PI*2);c.fill();
    // Pupila
    c.fillStyle='#0a0a0a';
    c.beginPath();c.ellipse(-5.5,-52.2,1.3,1.6,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 5.5,-52.2,1.3,1.6,0,0,Math.PI*2);c.fill();
    // Brilho duplo (reflexo)
    c.fillStyle='white';
    c.beginPath();c.arc(-4.4,-53.8,1.1,0,Math.PI*2);c.fill();
    c.beginPath();c.arc(-4.0,-51.8,.55,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 6.6,-53.8,1.1,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 6.2,-51.8,.55,0,Math.PI*2);c.fill();
    // Cílios superiores — curva suave e espessa
    c.strokeStyle='#1a1a1a';c.lineWidth=2.5;c.lineCap='round';
    c.beginPath();c.moveTo(-9.2,-52);c.bezierCurveTo(-8,-55.5,-5,-56.5,-2,-54.5);c.stroke();
    c.beginPath();c.moveTo( 2,-54.5);c.bezierCurveTo( 5,-56.5, 8,-55.5, 9.2,-52);c.stroke();
    // Cílios individuais
    c.lineWidth=1.4;
    [[-8.5,-52.5,-9,-55.5],[-6,-54,-6.5,-57],[-4,-54.5,-4,-57.5],[-2.5,-53.8,-2,-56.5]].forEach(([x1,y1,x2,y2])=>{
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    });
    [[8.5,-52.5,9,-55.5],[6,-54,6.5,-57],[4,-54.5,4,-57.5],[2.5,-53.8,2,-56.5]].forEach(([x1,y1,x2,y2])=>{
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    });
    // Cílios inferiores (detalhe)
    c.lineWidth=1;c.strokeStyle='rgba(30,30,30,.4)';
    [[-8,-50],[-6,-49.5],[-4,-49.2]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y);c.lineTo(x-.5,y+1.5);c.stroke();});
    [[8,-50],[6,-49.5],[4,-49.2]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+.5,y+1.5);c.stroke();});

    // ── Sobrancelhas femininas — finas, arqueadas ────────────
    c.strokeStyle=hrD;c.lineWidth=1.6;c.lineCap='round';
    c.beginPath();c.moveTo(-10,-57);c.bezierCurveTo(-8,-60.5,-4,-61,-1,-58.5);c.stroke();
    c.beginPath();c.moveTo( 1,-58.5);c.bezierCurveTo(4,-61,8,-60.5,10,-57);c.stroke();

    // ── Nariz feminino — botão delicado ─────────────────────
    c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=1;
    // Narinas suaves
    c.beginPath();c.arc(-2.5,-45.5,1.5,Math.PI*1.1,Math.PI*1.9);c.stroke();
    c.beginPath();c.arc( 2.5,-45.5,1.5,Math.PI*1.1,Math.PI*1.9);c.stroke();
    // Dorso nasal muito sutil
    c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=.8;
    c.beginPath();c.moveTo(0,-50);c.quadraticCurveTo(0.5,-48,0,-46);c.stroke();

    // ── Boca feminina — lábios carnudos com batom ────────────
    // Lábio superior
    c.fillStyle='rgba(210,55,85,.9)';
    c.beginPath();
    c.moveTo(-5.5,-44);
    c.bezierCurveTo(-4,-46,-2,-46.5, 0,-46);   // arco cupido esquerdo
    c.bezierCurveTo( 2,-46.5, 4,-46, 5.5,-44); // arco cupido direito
    c.bezierCurveTo( 3,-43.5, -3,-43.5,-5.5,-44);
    c.closePath();c.fill();
    // Lábio inferior
    c.fillStyle='rgba(225,80,100,.85)';
    c.beginPath();
    c.moveTo(-5.5,-44);
    c.bezierCurveTo(-4,-43,-2,-41.5, 0,-41);
    c.bezierCurveTo( 2,-41.5, 4,-43, 5.5,-44);
    c.bezierCurveTo( 3,-44.5,-3,-44.5,-5.5,-44);
    c.closePath();c.fill();
    // Brilho lábio inferior
    c.fillStyle='rgba(255,255,255,.25)';
    c.beginPath();c.ellipse(1,-42.2,2.5,1,0.1,0,Math.PI*2);c.fill();
    // Linha de separação
    c.strokeStyle='rgba(160,40,60,.5)';c.lineWidth=.9;
    c.beginPath();c.moveTo(-5.5,-44);c.bezierCurveTo(-2,-44.2,2,-44.2,5.5,-44);c.stroke();
    // Expressão
    if(hp<=1){c.strokeStyle='rgba(160,40,60,.7)';c.lineWidth=1.2;c.beginPath();c.arc(0,-42,4,Math.PI*1.2,Math.PI*1.8);c.stroke();}

    // ── Bochechas rosadas ────────────────────────────────────
    c.fillStyle='rgba(255,110,145,.22)';
    c.beginPath();c.ellipse(-8.5,-49,4.5,3,0.2,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 8.5,-49,4.5,3,-0.2,0,Math.PI*2);c.fill();
    // Pontos de blush
    c.fillStyle='rgba(255,100,130,.15)';
    for(let i=0;i<5;i++){
      c.beginPath();c.arc(-9+i*0.8,-49+Math.sin(i)*1,0.8,0,Math.PI*2);c.fill();
      c.beginPath();c.arc(7+i*0.8,-49+Math.sin(i)*1,0.8,0,Math.PI*2);c.fill();
    }

    // ── Brincos ──────────────────────────────────────────────
    c.fillStyle=hr;
    c.beginPath();c.arc(-13,-51,3.2,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 13,-51,3.2,0,Math.PI*2);c.fill();
    c.fillStyle='rgba(255,225,55,.95)';
    c.beginPath();c.arc(-13,-51,1.6,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 13,-51,1.6,0,Math.PI*2);c.fill();
    // Brilho brinco
    c.fillStyle='rgba(255,255,255,.7)';
    c.beginPath();c.arc(-12.4,-51.8,.5,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 13.6,-51.8,.5,0,Math.PI*2);c.fill();

  } else {
    // ╔══════════════════════════════════════════════════════════╗
    // ROSTO MASCULINO
    // ╚══════════════════════════════════════════════════════════╝

    // ── Cabeça masculina: mais larga, queixo quadrado ────────
    c.fillStyle=sk;
    c.beginPath();
    c.moveTo(0,-38);
    c.bezierCurveTo(12,-38,14,-42,14,-47);  // queixo direito quadrado
    c.bezierCurveTo(14,-56,13,-62, 0,-65);  // lateral direita
    c.bezierCurveTo(-13,-62,-14,-56,-14,-47);// lateral esquerda
    c.bezierCurveTo(-14,-42,-12,-38,  0,-38);// queixo esquerdo
    c.closePath();c.fill();
    // Queixo quadrado mais pronunciado
    c.fillStyle=sk;
    c.beginPath();c.moveTo(-12,-40);c.lineTo(-12,-45);c.lineTo(12,-45);c.lineTo(12,-40);c.quadraticCurveTo(0,-37,0,-37);c.closePath();c.fill();
    // Sombra lateral (mandíbula)
    c.fillStyle='rgba(0,0,0,.10)';
    c.beginPath();c.ellipse(8,-48,7,12,0.18,0,Math.PI*2);c.fill();
    // Linha mandíbula
    c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=1.5;
    c.beginPath();c.moveTo(-13,-42);c.bezierCurveTo(-8,-39,0,-38,8,-39);c.bezierCurveTo(10,-39,13,-42,13,-42);c.stroke();

    // ── Cabelo masculino curto ───────────────────────────────
    c.fillStyle=hr;
    // Cobertura do topo
    c.beginPath();
    c.moveTo(-14,-47);
    c.bezierCurveTo(-15,-56,-12,-66,-6,-68);
    c.bezierCurveTo(-3,-70, 3,-70, 6,-68);
    c.bezierCurveTo(12,-66,15,-56,14,-47);
    c.bezierCurveTo(8,-52,-8,-52,-14,-47);
    c.closePath();c.fill();
    // Laterais curtas
    c.fillStyle=hrD;
    c.beginPath();c.moveTo(-14,-47);c.bezierCurveTo(-15,-44,-15,-41,-14,-39);c.bezierCurveTo(-12,-40,-11,-42,-11,-47);c.closePath();c.fill();
    c.beginPath();c.moveTo(14,-47);c.bezierCurveTo(15,-44,15,-41,14,-39);c.bezierCurveTo(12,-40,11,-42,11,-47);c.closePath();c.fill();
    // Brilho do cabelo
    c.fillStyle='rgba(255,255,255,.18)';
    c.beginPath();c.ellipse(-1,-66,4,2.5,0.3,0,Math.PI*2);c.fill();
    // Linha de cabelo (hairline)
    c.strokeStyle=hrD;c.lineWidth=1.2;
    c.beginPath();c.moveTo(-12,-47);c.bezierCurveTo(-8,-46,-4,-45,0,-45);c.bezierCurveTo(4,-45,8,-46,12,-47);c.stroke();

    // ── Barba (5 o'clock shadow) ─────────────────────────────
    // Área de barba
    c.fillStyle='rgba(0,0,0,.11)';
    c.beginPath();c.ellipse(0,-42.5,9,5.5,0,0,Math.PI*2);c.fill(); // queixo
    c.beginPath();c.ellipse(-9,-45.5,3.5,3,0.25,0,Math.PI*2);c.fill(); // bochecha E
    c.beginPath();c.ellipse( 9,-45.5,3.5,3,-0.25,0,Math.PI*2);c.fill(); // bochecha D
    // Bigode
    c.fillStyle='rgba(0,0,0,.13)';
    c.beginPath();c.ellipse(-3,-44,2.5,1.5,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 3,-44,2.5,1.5,0,0,Math.PI*2);c.fill();
    // Textura de pelos
    c.fillStyle='rgba(0,0,0,.16)';
    [[-7,-45.5,0.7],[-4,-44.5,0.6],[-1.5,-43.5,0.7],[1.5,-43.5,0.7],[4,-44.5,0.6],[7,-45.5,0.7],
     [-8.5,-47,0.5],[-5.5,-46.5,0.6],[5.5,-46.5,0.6],[8.5,-47,0.5],
     [-2,-45,0.6],[0,-44.5,0.7],[2,-45,0.6]].forEach(([bx,by,br])=>{
      c.beginPath();c.arc(bx,by,br,0,Math.PI*2);c.fill();
    });

    // ── Olhos masculinos — fundos e sérios ───────────────────
    // Sombra supraorbital (sobrancelha pesa sobre o olho)
    c.fillStyle='rgba(0,0,0,.08)';
    c.beginPath();c.ellipse(-5,-51,5,2.5,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 5,-51,5,2.5,0,0,Math.PI*2);c.fill();
    // Branco do olho — formato mais fechado
    c.fillStyle='white';
    c.beginPath();
    c.moveTo(-8.5,-51.5);c.quadraticCurveTo(-5,-54,-1.5,-51.5);c.quadraticCurveTo(-5,-49.5,-8.5,-51.5);c.closePath();c.fill();
    c.beginPath();
    c.moveTo(1.5,-51.5);c.quadraticCurveTo(5,-54,8.5,-51.5);c.quadraticCurveTo(5,-49.5,1.5,-51.5);c.closePath();c.fill();
    // Íris verde-escura
    const irisM=hp<2?'#880000':'#1a4020';
    c.fillStyle=irisM;
    c.beginPath();c.ellipse(-5,-51.3,2.2,2.4,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 5,-51.3,2.2,2.4,0,0,Math.PI*2);c.fill();
    // Pupila
    c.fillStyle='#0a0a0a';
    c.beginPath();c.ellipse(-5,-51.4,1.1,1.4,0,0,Math.PI*2);c.fill();
    c.beginPath();c.ellipse( 5,-51.4,1.1,1.4,0,0,Math.PI*2);c.fill();
    // Brilho
    c.fillStyle='white';
    c.beginPath();c.arc(-4,-52.8,.8,0,Math.PI*2);c.fill();
    c.beginPath();c.arc( 6,-52.8,.8,0,Math.PI*2);c.fill();
    // Linha da pálpebra superior (mais marcada no homem)
    c.strokeStyle='rgba(20,20,20,.6)';c.lineWidth=1.4;c.lineCap='round';
    c.beginPath();c.moveTo(-8.5,-51.5);c.quadraticCurveTo(-5,-54,-1.5,-51.5);c.stroke();
    c.beginPath();c.moveTo( 1.5,-51.5);c.quadraticCurveTo( 5,-54, 8.5,-51.5);c.stroke();

    // ── Sobrancelhas masculinas — grossas e expressivas ──────
    // Base grossa (fillRect com bordas)
    c.fillStyle=hrD;
    c.beginPath();c.moveTo(-10,-57.5);c.bezierCurveTo(-8,-59.5,-4,-59,-1.5,-57.5);c.lineTo(-1.5,-55.5);c.bezierCurveTo(-4,-56,-8,-56.5,-10,-54.5);c.closePath();c.fill();
    c.beginPath();c.moveTo( 1.5,-57.5);c.bezierCurveTo(4,-59.5,8,-59,10,-57.5);c.lineTo(10,-54.5);c.bezierCurveTo(8,-56.5,4,-56,1.5,-55.5);c.closePath();c.fill();
    // Detalhe: rugas entre sobrancelhas (seriedade)
    c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=1.1;
    c.beginPath();c.moveTo(-1,-56);c.quadraticCurveTo(-0.5,-58,-.4,-59.5);c.stroke();
    c.beginPath();c.moveTo( 1,-56);c.quadraticCurveTo( 0.5,-58, .4,-59.5);c.stroke();

    // ── Nariz masculino — largo e estruturado ────────────────
    c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=1.5;c.lineCap='round';
    // Dorso nasal
    c.beginPath();c.moveTo(0,-53);c.bezierCurveTo(-0.5,-50,-.8,-48,-.5,-46.5);c.stroke();
    // Asa esquerda
    c.beginPath();c.moveTo(-.5,-46.5);c.bezierCurveTo(-2,-47,-3.5,-46.5,-3.5,-45);c.quadraticCurveTo(-3,-44,-2,-43.8);c.stroke();
    // Asa direita
    c.beginPath();c.moveTo(.5,-46.5);c.bezierCurveTo(2,-47,3.5,-46.5,3.5,-45);c.quadraticCurveTo(3,-44,2,-43.8);c.stroke();
    // Linha da base do nariz
    c.strokeStyle='rgba(0,0,0,.12)';c.lineWidth=1.2;
    c.beginPath();c.moveTo(-2,-43.8);c.quadraticCurveTo(0,-43,2,-43.8);c.stroke();

    // ── Boca masculina — lábios finos, firmes ────────────────
    // Lábio superior (fino)
    c.fillStyle='rgba(150,80,65,.7)';
    c.beginPath();
    c.moveTo(-5,-44);c.bezierCurveTo(-3,-45.5,-1.5,-45.5,0,-45);
    c.bezierCurveTo(1.5,-45.5,3,-45.5,5,-44);
    c.bezierCurveTo(3,-43.5,-3,-43.5,-5,-44);c.closePath();c.fill();
    // Lábio inferior (levemente mais cheio)
    c.fillStyle='rgba(160,90,75,.65)';
    c.beginPath();
    c.moveTo(-5,-44);c.bezierCurveTo(-3,-43,0,-42,0,-42);
    c.bezierCurveTo(0,-42,3,-43,5,-44);
    c.bezierCurveTo(3,-44,-3,-44,-5,-44);c.closePath();c.fill();
    // Linha de separação
    c.strokeStyle='rgba(100,50,40,.45)';c.lineWidth=1;
    c.beginPath();c.moveTo(-5,-44);c.bezierCurveTo(-2,-44.1,2,-44.1,5,-44);c.stroke();
    // Expressão
    if(hp>1){c.strokeStyle='rgba(120,60,50,.6)';c.lineWidth=1.2;c.beginPath();c.arc(0,-43.2,4,.2,Math.PI*.8);c.stroke();}
    else     {c.strokeStyle='rgba(120,60,50,.7)';c.lineWidth=1.2;c.beginPath();c.arc(0,-42,3.5,Math.PI*1.15,Math.PI*1.85);c.stroke();}
  }

  c.restore();
}

// ══════════════════════════════════════════════════════════════
// PARTICLES & FLOAT TEXTS
// ══════════════════════════════════════════════════════════════
function spawnP(list,x,y,col,n=10,sp=3.5){
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s2=sp*(.4+Math.random());list.push({x,y,vx:Math.cos(a)*s2,vy:Math.sin(a)*s2-sp*.4,life:1,col,sz:3+Math.random()*4,star:false});}
}
function spawnStar(list,x,y,n=8){
  const cols=["#f1c40f","#ff6b35","#ee2222","#a78bfa","#2ecc71","#3498db"];
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,sp=4+Math.random()*2;list.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,col:cols[i%cols.length],sz:4+Math.random()*3,star:true});}
}
function updateP(c,list,cx,dt){
  for(let i=list.length-1;i>=0;i--){
    const p=list[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.18*dt;p.life-=.04*dt;
    if(p.life<=0){list.splice(i,1);continue;}
    c.save();c.globalAlpha=p.life;c.translate(p.x-cx,p.y);c.rotate(p.x*.01);
    if(p.star){c.fillStyle=p.col;c.beginPath();for(let s2=0;s2<5;s2++){const sa=s2/5*Math.PI*2-Math.PI/2,ia=sa+Math.PI/5;c.lineTo(Math.cos(sa)*p.sz,Math.sin(sa)*p.sz);c.lineTo(Math.cos(ia)*p.sz*.4,Math.sin(ia)*p.sz*.4);}c.closePath();c.fill();}
    else{c.fillStyle=p.col;c.beginPath();c.arc(0,0,p.sz*p.life,0,Math.PI*2);c.fill();}
    c.restore();c.globalAlpha=1;
  }
}
function spawnFT(list,x,y,text,col="#2ecc71",sz=18){list.push({x,y,text,col,sz,life:1,vy:-1.5});}
function updateFT(c,list,cx,dt){
  for(let i=list.length-1;i>=0;i--){
    const ft=list[i];ft.y+=ft.vy*dt;ft.life-=.025*dt;
    if(ft.life<=0){list.splice(i,1);continue;}
    c.save();c.globalAlpha=ft.life;c.font=`bold ${ft.sz}px 'Segoe UI',Arial`;c.fillStyle=ft.col;c.textAlign="center";c.shadowColor=ft.col;c.shadowBlur=8;c.fillText(ft.text,ft.x-cx,ft.y);c.restore();c.textAlign="left";
  }
}

// ══════════════════════════════════════════════════════════════
// HUD
// ══════════════════════════════════════════════════════════════
function drawHUD(c,gs,lv,ch){
  c.save();
  c.shadowBlur=0;c.shadowColor='transparent';

  const pct=Math.min(1,gs.col/lv.camps);
  const displayEarn=gs.col*150+gs.bonusEarned;

  // ── TOP BAR background ──────────────────────────────────
  const BAR_H=58, PB_H=7; // compact bar height
  c.fillStyle="rgba(0,0,0,.72)";
  c.fillRect(0,0,GW,BAR_H+PB_H);

  // ── ROW 1: level name (left) | timer (right) ────────────
  c.fillStyle="#fff";
  c.font="bold 14px 'Segoe UI',Arial";
  c.textAlign="left";
  c.fillText(lv.name,10,18);

  // Timer — colour-coded
  const tc=gs.time<=10?"#ff4040":gs.time<=20?"#ffaa00":"#7ee8ff";
  c.fillStyle=tc;
  c.font=`bold 16px 'Segoe UI',Arial`;
  c.textAlign="right";
  c.fillText(`⏱ ${gs.time}s`,GW-10,18);

  // ── ROW 2: R$ earned (left) | campaigns (center) | hearts (right) ──
  c.textAlign="left";
  c.fillStyle="#2ecc71";
  c.font="bold 13px 'Segoe UI',Arial";
  c.fillText(`R$ ${displayEarn.toLocaleString("pt-BR")}`,10,38);

  // Campaigns pill — center
  c.fillStyle="#f1c40f";
  c.font="bold 13px 'Segoe UI',Arial";
  c.textAlign="center";
  c.fillText(`📱 ${gs.col}/${lv.camps}`,GW/2,38);

  // Hearts — drawn as filled/empty circles (no emoji font issues)
  for(let i=0;i<3;i++){
    const hx=GW-12-i*22, hy=32;
    c.fillStyle=i<gs.hp?"#e74c3c":"rgba(255,255,255,.2)";
    c.beginPath();
    // Simple heart shape via arc approximation
    c.arc(hx-3,hy-3,5,Math.PI,0);
    c.arc(hx+3,hy-3,5,Math.PI,0);
    c.lineTo(hx,hy+5);
    c.closePath();
    c.fill();
    if(i<gs.hp){
      c.fillStyle="rgba(255,255,255,.25)";
      c.beginPath();c.arc(hx-2,hy-5,2,0,Math.PI*2);c.fill();
    }
  }

  // ── ROW 3: char name (left) | combo (right) ─────────────
  c.textAlign="left";
  c.fillStyle="rgba(167,139,250,.85)";
  c.font="10px 'Segoe UI',Arial";
  c.fillText(ch.name,10,52);

  if(gs.combo>1){
    c.fillStyle="#f1c40f";
    c.font="bold 12px 'Segoe UI',Arial";
    c.textAlign="right";
    c.fillText(`🔥 COMBO x${Math.min(gs.combo,9)}`,GW-10,52);
  }

  // ── PROGRESS BAR ──────────────────────────────────────────
  c.fillStyle="rgba(255,255,255,.08)";c.fillRect(0,BAR_H,GW,PB_H);
  let pbg=c.createLinearGradient(0,0,GW,0);
  pbg.addColorStop(0,"#2ecc71");pbg.addColorStop(1,"#16a085");
  c.fillStyle=pbg;c.fillRect(0,BAR_H,GW*pct,PB_H);
  // Progress label inside bar
  if(pct>0.08){
    c.fillStyle="rgba(255,255,255,.45)";
    c.font="bold 5px Arial";
    c.textAlign="left";
    c.fillText(`${Math.round(pct*100)}%`,4,BAR_H+5);
  }

  // ── STATUS PILLS (below bar, stack vertically) ───────────
  c.textAlign="left";
  let _sy=BAR_H+PB_H+6;
  const pill=(label,bg)=>{
    rr(c,8,_sy,label.length*6.2+12,17,5,bg,null);
    c.fillStyle="#fff";c.font="bold 9px Arial";
    c.fillText(label,14,_sy+11);
    _sy+=21;
  };
  if(gs.eff.speed>0)  pill(`⚡ TURBO ${Math.ceil(gs.eff.speed/60)}s`,"rgba(241,196,15,.35)");
  if(gs.eff.magnet>0) pill(`🧲 ÍMANE ${Math.ceil(gs.eff.magnet/60)}s`,"rgba(231,76,60,.35)");
  if(gs.pitFalls>0&&lv.pits) pill(`⚠ ${gs.pitFalls}x buraco`,"rgba(255,50,50,.3)");

  // ── MINIMAP (bottom of canvas, above ctrl bar) ───────────
  const mw=110,mh=12,mx2=GW/2-mw/2,my2=GH-18;
  rr(c,mx2-2,my2-2,mw+4,mh+4,4,"rgba(0,0,0,.55)",null);
  rr(c,mx2,my2,mw,mh,3,"rgba(255,255,255,.08)",null);
  // Ground segments
  c.fillStyle="rgba(255,255,255,.04)";c.fillRect(mx2,my2,mw,mh);
  // Camps
  gs.camps.filter(cp=>!cp.done).forEach(cp=>{
    c.fillStyle="#f1c40f";
    c.fillRect(mx2+(cp.x/LW)*mw-1,my2+2,2,mh-4);
  });
  // Player dot
  const pdot=mx2+(gs.p.x/LW)*mw;
  c.fillStyle="#2ecc71";c.beginPath();c.arc(pdot,my2+mh/2,4,0,Math.PI*2);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(pdot,my2+mh/2,2,0,Math.PI*2);c.fill();

  // ── WIN OVERLAY ────────────────────────────────────────────
  if(gs.win){
    c.fillStyle="rgba(0,0,0,.5)";c.fillRect(0,0,GW,GH);
    c.fillStyle="#f1c40f";c.font="bold 28px 'Arial Black',Arial";
    c.textAlign="center";c.shadowColor="#f1c40f";c.shadowBlur=18;
    c.fillText("🎉 FASE COMPLETA!",GW/2,GH/2-12);
    c.font="15px 'Segoe UI',Arial";c.fillStyle="#fff";c.shadowBlur=0;
    c.fillText(`R$ ${displayEarn.toLocaleString("pt-BR")} faturados!`,GW/2,GH/2+16);
    c.textAlign="left";
  }
  if(gs.dead&&!gs.win){c.fillStyle="rgba(200,0,0,.12)";c.fillRect(0,0,GW,GH);}

  // ── PAUSE OVERLAY ──────────────────────────────────────────
  if(gs.paused){
    c.fillStyle="rgba(0,0,0,.65)";c.fillRect(0,0,GW,GH);
    c.fillStyle="#fff";c.font="bold 26px 'Segoe UI',Arial";
    c.textAlign="center";
    c.fillText("⏸ PAUSADO",GW/2,GH/2-10);
    c.fillStyle="rgba(255,255,255,.55)";c.font="13px 'Segoe UI',Arial";
    c.fillText("Toque para continuar",GW/2,GH/2+18);
    c.textAlign="left";
  }

  c.restore();
}

// ══════════════════════════════════════════════════════════════
// GAME LOOP
// ══════════════════════════════════════════════════════════════
function gameLoop(ts){
  animId=requestAnimationFrame(gameLoop);
  if(!gs)return;
  const dt=Math.min((ts-(gameLoop._last||ts))/16.67,2.8);
  gameLoop._last=ts; // always update — prevents dt spike on unpause
  if(gs.paused)return;
  const lv=LEVELS[lvIdx],pl=gs.p,eff=gs.eff;
  const speedMult=lv.spd*(eff.speed>0?1.7:1);

  gs.tick=(gs.tick+dt)%(Math.PI*200); // wrap to prevent float drift
  gs.tacc+=dt;
  if(gs.tacc>=60){gs.time--;gs.tacc-=60;}
  if(gs.time<=0&&!gs.win)gs.dead=true;
  if(gs.shake>0)gs.shake=Math.max(0,gs.shake-.12*dt);
  if(gs.comboT>0){gs.comboT-=dt;if(gs.comboT<=0)gs.combo=0;}
  if(pl.invuln>0)pl.invuln-=dt;
  if(pl.jcd>0)pl.jcd-=dt;
  if(eff.speed>0)eff.speed-=dt;
  if(eff.magnet>0)eff.magnet-=dt;

  gs.plats.forEach(p=>{if(!p.moving)return;p.t=(p.t||0)+dt;p.x=p.ox+Math.sin(p.t*p.dx*.025)*p.range;});

  if(!gs.dead&&!gs.win){
    const spd=SPD*speedMult;
    // Joystick input merged with keyboard
    const goL=keys.l;
    const goR=keys.r;
    if(goL){pl.vx+=(-spd-pl.vx)*.22*dt;pl.left=true;}
    else if(goR){pl.vx+=(spd-pl.vx)*.22*dt;pl.left=false;}
    else{if(lv.slip&&pl.gr)pl.vx*=Math.pow(.88,dt);else pl.vx*=Math.pow(.7,dt);}

    const wantJump=keys.j;
    if(wantJump&&!keys._jp){
      if(pl.gr&&pl.jcd<=0){pl.vy=JUMPV;pl.gr=false;pl.jcd=10;pl.djump=1;SFX.jump();spawnP(gs.particles,pl.x,pl.y,"rgba(200,200,200,.7)",6,2.5);}
      else if(!pl.gr&&pl.djump===1&&pl.jcd<=0){pl.vy=JUMPV*.85;pl.djump=0;pl.jcd=10;SFX.jump();spawnStar(gs.particles,pl.x,pl.y,7);}
    }
    keys._jp=wantJump;

    const oldY=pl.y;
    pl.vy=Math.min(pl.vy+GRAV*dt,22);
    pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;
    pl.x=Math.max(20,Math.min(pl.x,LW-20));
    if(Math.abs(pl.vx)>.5){pl.wf+=dt;pl.wf=pl.wf%(Math.PI*2/0.26);}
    else pl.wf=Math.abs(pl.wf)<0.08?0:pl.wf*0.80;
    // SAVE mid-air state BEFORE platform snap zeros vy
    const midAirVy=pl.vy, midAirY=pl.y;

    const wasGr=pl.gr;pl.gr=false;
    for(const p of gs.plats){
      if(pl.x+11>p.x&&pl.x-11<p.x+p.w){
        if(pl.vy>=0&&oldY<=p.y+3&&pl.y>=p.y&&pl.y<p.y+24){
          if(!wasGr)SFX.land();
          pl.y=p.y;pl.vy=0;pl.gr=true;pl.djump=1;
          if(p.moving){const prev=p.ox+Math.sin((p.t-dt)*p.dx*.025)*p.range;pl.x+=p.x-prev;}
          break;
        }
      }
    }

    if(eff.magnet>0)gs.camps.filter(cp=>!cp.done).forEach(cp=>{const dx=pl.x-(cp.x+14),dy=pl.y-(cp.y+20);if(Math.sqrt(dx*dx+dy*dy)<130){cp.x+=dx*.08*dt;cp.y+=dy*.08*dt;}});

    for(const camp of gs.camps){
      if(camp.done)continue;
      const dx=pl.x-(camp.x+14),dy=pl.y-(camp.y+22);
      if(Math.sqrt(dx*dx+dy*dy)<32){
        camp.done=true;gs.col++;gs.combo=(gs.comboT>0)?gs.combo+1:1;gs.comboT=180;
        const bonus=gs.combo>=3?50:0;
        if(bonus>0)gs.bonusEarned+=bonus;
        if(gs.combo>=3){SFX.combo();spawnFT(gs.floatTexts,pl.x,pl.y-62,`COMBO x${gs.combo}!`,"#f1c40f",20);}
        SFX.pick();spawnStar(gs.particles,camp.x+14,camp.y+20,10);
        spawnFT(gs.floatTexts,camp.x+14,camp.y,`+R$${150+bonus}`,"#2ecc71",18);
        if(bonus>0)spawnFT(gs.floatTexts,camp.x+14,camp.y-24,`+R$${bonus} BÔNUS!`,"#f1c40f",13);
      }
    }

    for(const pu of gs.powerups){
      if(pu.done)continue;
      const dx=pl.x-(pu.x+14),dy=pl.y-(pu.y+14);
      if(Math.sqrt(dx*dx+dy*dy)<30){
        pu.done=true;SFX.pwup();const pw=PWUP_CFG[pu.type];
        if(pu.type==="time")gs.time=Math.min(gs.time+20,LEVELS[lvIdx].time);
        if(pu.type==="speed")eff.speed=360;
        if(pu.type==="magnet")eff.magnet=360;
        spawnStar(gs.particles,pu.x+14,pu.y+14,14);spawnFT(gs.floatTexts,pu.x+14,pu.y-10,pw.desc,pw.color,16);
      }
    }

    if(pl.invuln<=0){
      for(const en of gs.enemies){
        if(en.stun>0||en.dying)continue;

        const enCX = en.x+12;           // enemy sprite center X
        const hdx  = pl.x - enCX;       // signed horizontal delta (player - enemy)
        const absDx= Math.abs(hdx);

        // ── GEOMETRY (verified from drawEnemy + makeEnemies) ───
        // en.y = platform.y - 28
        // sprite drawn at translate(en.x+12, en.y+14)
        // body rect: rr(-10,-10,20,20) → world coords:
        //   left=en.x+2  right=en.x+22  top=en.y+4  bottom=en.y+24
        const enBodyTop = en.y + 4;    // top of enemy body in world
        const enBodyBot = en.y + 24;   // bottom of enemy body
        const enBodyHalf= en.y + 14;   // vertical center

        // ── STOMP: line-crossing detection (Mario-style) ───────
        // Player feet (midAirY) crossed enBodyTop from above this frame:
        //   * was ABOVE top last frame:  oldY < enBodyTop
        //   * reached/passed top now:   midAirY >= enBodyTop
        //   * was moving DOWNWARD:      midAirVy > 0  (pre-platform-snap vy)
        //   * horizontal overlap with body (±30px from center)
        const crossedBodyTop = oldY < enBodyTop && midAirY >= enBodyTop;
        const stompOK = midAirVy > 0 && crossedBodyTop && absDx < 30;

        if(stompOK){
          // Mark dead
          en.dying=true; en.dyingT=0; en.stun=9999;
          gs.kills++;
          gs.stompChain++;
          gs.lastStompTime=gs.tick;

          // Bounce — force upward regardless of platform snap
          pl.vy   = JUMPV * 0.85;
          pl.y    = midAirY - 2;   // lift feet just above body top
          pl.gr   = false;
          pl.djump= 1;             // restore double-jump
          pl.invuln = 25;          // brief grace so no immediate damage

          // Chain bonus: 50, 100, 150, 200 (max)
          const killBonus = Math.min(gs.stompChain, 4) * 50;
          gs.bonusEarned += killBonus;
          gs.shake = 0.7;

          // Audio + particles
          SFX.jump();
          spawnStar(gs.particles, enCX, enBodyTop, 22);
          spawnP(gs.particles,    enCX, enBodyTop, "#f1c40f", 8, 3.5);

          // Float texts
          const chain = gs.stompChain > 1 ? ` x${gs.stompChain}` : "";
          spawnFT(gs.floatTexts, enCX, en.y-18,
                  `💥 KO!${chain}`, "#f1c40f", gs.stompChain>1 ? 28 : 22);
          spawnFT(gs.floatTexts, enCX, en.y-44,
                  `+R$${killBonus}`, "#2ecc71", 13);
          break; // one stomp per frame
        }

        // ── DAMAGE: body-box overlap (not a stomp from above) ──
        // Player centre vs enemy body rectangle (with margin)
        const plCY  = pl.y - 18;   // player vertical centre (torso)
        const dxBox = Math.abs(hdx);
        const dyBox = Math.abs(plCY - enBodyHalf);
        if(dxBox < 22 && dyBox < 24){
          gs.stompChain = 0;
          gs.hp = Math.max(0, gs.hp - 1);
          pl.invuln = 90; gs.shake = 1.4; SFX.hurt();
          // Knockback away from enemy
          pl.vx  = (hdx >= 0 ? 1 : -1) * 5;
          pl.vy  = -5;
          pl.gr  = false;
          spawnP(gs.particles, pl.x, pl.y-20, "#e74c3c", 10, 4);
          spawnFT(gs.floatTexts, pl.x, pl.y-55, "FLASH! 📸", "#ff4444", 16);
          if(gs.hp <= 0) gs.dead = true;
          break;
        }
      }
    }
    // Decay stomp chain if idle for ~3 seconds
    if(gs.stompChain > 0 && gs.tick - gs.lastStompTime > 200) gs.stompChain = 0;
    gs.enemies=gs.enemies.filter(en=>{
      if(en.dying){
        en.dyingT=(en.dyingT||0)+dt;
        return en.dyingT<45; // remove after ~0.75s
      }
      if(en.stun>0){en.stun-=dt;return true;}
      en.x+=en.vx*en.dir*lv.spd*dt;
      if(en.x<en.px+5||en.x>en.px+en.pw-32)en.dir*=-1;
      return true;
    });
    // Update safe checkpoint (on ground, moving right, not in post-respawn invuln)
    if(pl.gr&&pl.x>gs.lastSafeX&&pl.invuln<60){gs.lastSafeX=pl.x;gs.lastSafeY=pl.y;}
    if(gs.col>=lv.camps)gs.win=true;
    // Pit fall — lose R$150 (one campaign), respawn at checkpoint
    if(pl.y>GH+60){
      if(lv.pits&&gs.col>0){
        gs.col=Math.max(0,gs.col-1);gs.pitFalls++;
        spawnFT(gs.floatTexts,gs.lastSafeX,gs.lastSafeY-40,"-R$150 BURACO!","#ff4444",18);
        gs.shake=2;SFX.hurt();
      } else if(!lv.pits){
        gs.hp=0;gs.dead=true;
      } else {
        gs.pitFalls++;
        spawnFT(gs.floatTexts,gs.lastSafeX,gs.lastSafeY-40,"BURACO! 💀","#ff4444",18);
        gs.shake=2;SFX.hurt();
      }
      // Respawn at last safe position — ensure not inside a pit
      let rspX=Math.max(80,gs.lastSafeX-50);
      // Nudge respawn back from pit edges
      const pits=PIT_DEFS[lvIdx]||[];
      for(const pit of pits){
        if(rspX>pit.x-20&&rspX<pit.x+pit.w+20){
          rspX=Math.max(40,pit.x-30);break;
        }
      }
      pl.x=rspX;pl.y=gs.lastSafeY-10;
      pl.vx=0;pl.vy=0;pl.djump=1;pl.gr=false;pl.invuln=120;
    }
    const tCx=pl.x-GW*.36;gs.cx+=(tCx-gs.cx)*CAMV*dt;gs.cx=Math.max(0,Math.min(gs.cx,LW-GW));
  }

  if(!_ctx)_ctx=document.getElementById("game-canvas").getContext("2d");
  const c=_ctx;
  // Reset canvas state — prevents bleed between frames
  c.setLineDash([]);c.lineCap='butt';c.lineJoin='miter';
  c.shadowBlur=0;c.shadowColor='transparent';c.globalAlpha=1;
  c.textAlign='left';c.lineWidth=1;
  drawBG(c,lv.season,gs.cx,gs.tick,gs.shake);
  for(const p of gs.plats)drawPlat(c,p,lv.season,gs.cx);
  for(const pu of gs.powerups)drawPU(c,pu,gs.cx,gs.tick);
  for(const camp of gs.camps)drawCamp(c,camp,gs.cx,gs.tick);
  for(const en of gs.enemies)drawEnemy(c,en,gs.cx,gs.tick);
  // Kill indicator: show reticle on enemy when player is falling toward them
  if(!gs.p.gr&&gs.p.vy>0&&gs.p.invuln<=0){
    for(const en of gs.enemies){
      if(en.stun>0||en.dying)continue;
      const enCX2=en.x+12, enKT2=en.y+4, enKB2=en.y+18;
      const dx2=gs.p.x-enCX2;
      // Player is above and horizontally aligned
      if(Math.abs(dx2)<40&&gs.p.y<enKB2+60&&gs.p.y>enKT2-80){
        const progress=Math.max(0,1-(enKT2-gs.p.y)/80);
        const alpha=Math.min(0.85,progress*1.5);
        const px3=enCX2-gs.cx, py3=en.y-gs.cx*0; // world→screen
        const py3s=en.y-4; // screen y
        // Pulsing reticle on enemy head
        c.save();
        c.globalAlpha=alpha;
        c.strokeStyle="#f1c40f";
        c.lineWidth=2+progress;
        const pulse=1+0.15*Math.sin(gs.tick*0.25);
        c.beginPath();c.arc(enCX2-gs.cx,py3s,14*pulse,0,Math.PI*2);c.stroke();
        // Cross hair
        c.beginPath();
        c.moveTo(enCX2-gs.cx-18,py3s);c.lineTo(enCX2-gs.cx-8,py3s);
        c.moveTo(enCX2-gs.cx+8, py3s);c.lineTo(enCX2-gs.cx+18,py3s);
        c.moveTo(enCX2-gs.cx,py3s-18);c.lineTo(enCX2-gs.cx,py3s-8);
        c.moveTo(enCX2-gs.cx,py3s+8); c.lineTo(enCX2-gs.cx,py3s+18);
        c.stroke();
        // Down arrow above player
        c.fillStyle="#f1c40f";
        c.font=`bold ${14+Math.floor(progress*4)}px Arial`;
        c.textAlign="center";
        c.fillText("▼",gs.p.x-gs.cx,gs.p.y-8-gs.cx*0);
        c.textAlign="left";
        c.restore();
        break;
      }
    }
  }
  updateP(c,gs.particles,gs.cx,dt);
  const showChar=pl.invuln<=0||Math.floor(gs.tick*.15)%2===0;
  if(showChar)drawChar(c,pl.x-gs.cx,pl.y-5,char,pl.left,pl.wf,!pl.gr,gs.hp,eff.speed,gs.tick);
  updateFT(c,gs.floatTexts,gs.cx,dt);
  drawHUD(c,gs,lv,char);

  if(gs.dead&&!gs._dh){gs._dh=true;setTimeout(showGameOver,700);}
  if(gs.win&&!gs._wh){
    gs._wh=true;SFX.win();
    const earned=gs.col*150+gs.bonusEarned;total+=earned;
    lvResults.push({lv:LEVELS[lvIdx],earned,col:gs.col});
    setTimeout(()=>lvIdx>=LEVELS.length-1?showVictory():showLevelWin(lvIdx,earned),1100);
  }
}

// ══════════════════════════════════════════════════════════════
// ARROW BUTTONS SETUP
// ══════════════════════════════════════════════════════════════
function setupJoystick(){
  function bindBtn(id, key){
    const btn = document.getElementById(id);
    if(!btn) return;
    function press(e){ e.preventDefault(); keys[key]=true;  btn.classList.add('pressed'); }
    function release(e){ e.preventDefault(); keys[key]=false; btn.classList.remove('pressed'); }
    btn.addEventListener('touchstart',  press,   {passive:false});
    btn.addEventListener('touchend',    release, {passive:false});
    btn.addEventListener('touchcancel', release, {passive:false});
    btn.addEventListener('mousedown',  press);
    btn.addEventListener('mouseup',    release);
    btn.addEventListener('mouseleave', release);
  }
  bindBtn('btn-left',  'l');
  bindBtn('btn-right', 'r');
}

// ══════════════════════════════════════════════════════════════
// JUMP BUTTON SETUP
// ══════════════════════════════════════════════════════════════
function setupJump(){
  const btn=document.getElementById("jump-btn");
  function jDown(e){e.preventDefault();keys.j=true;btn.classList.add("pressed");}
  function jUp(e){e.preventDefault();keys.j=false;keys._jp=false;btn.classList.remove("pressed");}
  btn.addEventListener("touchstart",jDown,{passive:false});
  btn.addEventListener("touchend",jUp,{passive:false});
  btn.addEventListener("touchcancel",jUp,{passive:false});
  btn.addEventListener("mousedown",jDown);
  btn.addEventListener("mouseup",jUp);
  btn.addEventListener("mouseleave",jUp);
}

// ══════════════════════════════════════════════════════════════
// GLOBAL TOUCH PASSTHROUGH (prevents scrolling/zooming in game)
// ══════════════════════════════════════════════════════════════
function setupGlobalTouch(){
  document.addEventListener("touchmove",e=>{if(e.target.closest("#scr-game"))e.preventDefault();},{passive:false});
  document.addEventListener("contextmenu",e=>e.preventDefault());
  // Keyboard
  window.addEventListener("keydown",e=>{
    if(["ArrowLeft","a"].includes(e.key))keys.l=true;
    if(["ArrowRight","d"].includes(e.key))keys.r=true;
    if(["ArrowUp","w"," "].includes(e.key)){keys.j=true;e.preventDefault();}
    if(e.key==="Escape"&&gs)gs.paused=!gs.paused;
  });
  window.addEventListener("keyup",e=>{
    if(["ArrowLeft","a"].includes(e.key))keys.l=false;
    if(["ArrowRight","d"].includes(e.key))keys.r=false;
    if(["ArrowUp","w"," "].includes(e.key)){keys.j=false;keys._jp=false;}
  });
  // Canvas click to unpause
  document.getElementById("game-canvas").addEventListener("click",()=>{if(gs&&gs.paused)gs.paused=false;});
}

function togglePause(){if(gs)gs.paused=!gs.paused;}

// ══════════════════════════════════════════════════════════════
// SCREENS
// ══════════════════════════════════════════════════════════════
function showScreen(name){
  document.querySelectorAll('[id^="scr-"]').forEach(el=>{el.classList.add("hidden");});
  const el=document.getElementById("scr-"+name);
  if(el)el.classList.remove("hidden");
  if(animId&&name!=="game"){cancelAnimationFrame(animId);animId=null;gameLoop._last=0;}
  if(name==="game")resizeCanvas();
}

function startCustomize(){ensureAudio();showScreen("customize");buildColorDots();startPreview();}

function showHistory(){
  const el=document.getElementById("scr-history");
  el.innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;width:100%;margin-bottom:18px">
      <button class="btn-back" onclick="showScreen('title')">← Voltar</button>
      <h2 style="color:#fff;font-size:18px;font-weight:700;margin:0;flex:1;text-align:center">📊 Histórico</h2>
    </div>
    <div class="stat-box" style="width:100%">
      ${lvResults.length===0?'<p style="color:rgba(255,255,255,.5);text-align:center">Nenhuma fase ainda.</p>':
        lvResults.map(r=>`<div class="s-row"><span>${r.lv.name}</span><b style="color:#2ecc71">R$ ${r.earned.toLocaleString("pt-BR")}</b></div>`).join("")}
      <div style="border-top:1px solid rgba(255,255,255,.1);padding-top:12px">
        <div class="s-row"><span>💰 Total Geral</span><b style="color:#f1c40f">R$ ${total.toLocaleString("pt-BR")}</b></div>
      </div>
    </div>
    <button class="btn-main" onclick="showScreen('title')" style="margin-top:20px">🏠 Menu</button>`;
  showScreen("history");
}

function showLevelWin(li,earned){
  const lv=LEVELS[li],nx=LEVELS[li+1];
  const el=document.getElementById("scr-levelwin");
  el.style.background="linear-gradient(160deg,#0a2018,#1a8048 55%,#27ae60)";
  el.innerHTML=`
    
    ${[...Array(12)].map((_,i)=>`<span style="position:absolute;left:${(i*137)%90}%;font-size:20px;animation:fall ${1.8+(i%4)*.4}s ${i*.12}s infinite">${["🎉","💰","📱","⭐"][i%4]}</span>`).join("")}
    <div style="font-size:78px;animation:pop .5s ease-out">🎉</div>
    <h2 style="color:#fff;font-size:clamp(22px,6vw,28px);font-weight:900;margin:0">Fase Completa!</h2>
    <p style="color:#a8f0c6;font-size:16px;margin:0">${lv.name}</p>
    <div class="stat-box" style="width:100%">
      <div class="s-row"><span>📱 Campanhas</span><b style="color:#f1c40f">${lv.camps}/${lv.camps}</b></div>
      ${gs&&gs.kills>0?`<div class="s-row"><span>💥 Paparazzi eliminados</span><b style="color:#ff9944">${gs.kills}</b></div>`:''}
      ${gs&&gs.bonusEarned>0?`<div class="s-row"><span>🔥 Bônus combo</span><b style="color:#f1c40f">+R$ ${gs.bonusEarned.toLocaleString("pt-BR")}</b></div>`:''}
      ${gs&&gs.pitFalls>0?`<div class="s-row"><span>⚠ Quedas em buracos</span><b style="color:#ff6666">-R$ ${(gs.pitFalls*150).toLocaleString("pt-BR")}</b></div>`:''}
      <div class="s-row"><span>💰 Faturamento Total</span><b style="color:#2ecc71">R$ ${earned.toLocaleString("pt-BR")}</b></div>
      <div style="border-top:1px solid rgba(255,255,255,.1);padding-top:10px">
        <div class="s-row"><span>📊 Total Acumulado</span><b style="color:#f1c40f">R$ ${total.toLocaleString("pt-BR")}</b></div>
      </div>
    </div>
    ${nx?`<div style="background:rgba(167,139,250,.15);border:1px solid rgba(167,139,250,.3);border-radius:10px;padding:10px 14px;width:100%;text-align:center">
      <div style="color:rgba(255,255,255,.6);font-size:11px">Próxima fase</div>
      <div style="color:#fff;font-size:16px;font-weight:700">${nx.name}</div>
      <div style="color:rgba(255,255,255,.5);font-size:12px">${nx.desc}</div></div>`:""}
    <button class="btn-main" onclick="launchGameAt(${li+1})">${nx?`➡ ${nx.name}`:"🏆 Ver Resultado"}</button>
    <button class="btn-ghost" onclick="launchGameAt(${li})">🔄 Repetir Fase</button>`;
  showScreen("levelwin");
}

function showGameOver(){
  const el=document.getElementById("scr-gameover");
  el.style.background="linear-gradient(160deg,#3d0a0a,#c0392b 55%,#e74c3c)";
  const reason=gs&&gs.hp<=0?"Os paparazzi te capturaram!":"O tempo esgotou!";
  el.innerHTML=`
    <div style="font-size:80px">😰</div>
    <h2 style="color:#fff;font-size:clamp(22px,6vw,28px);font-weight:900;margin:0">Fim de Jogo!</h2>
    <p style="color:#fadbd8;font-size:14px;margin:0;text-align:center">${reason}</p>
    <div class="stat-box" style="width:100%">
      <div class="s-row"><span>📊 Total Acumulado</span><b style="color:#f1c40f">R$ ${total.toLocaleString("pt-BR")}</b></div>
      <div class="s-row"><span>🎯 Fase</span><b>${LEVELS[lvIdx].name}</b></div>
      <div class="s-row"><span>📱 Campanhas</span><b>${gs?gs.col:0}/${LEVELS[lvIdx].camps}</b></div>
    </div>
    <button class="btn-main" onclick="launchGameAt(${lvIdx})">🔄 Tentar Novamente</button>
    <button class="btn-ghost" onclick="resetAndGoTitle()">🏠 Menu Principal</button>`;
  showScreen("gameover");
}

function showVictory(){
  const el=document.getElementById("scr-victory");
  el.style.background="linear-gradient(160deg,#06061a,#12063a 50%,#1e0a50)";
  const rank=total>=5000?"🌟 Super Star":total>=3500?"🔥 Influenciador Pro":"👏 Bom trabalho!";
  el.innerHTML=`
    
    ${[...Array(20)].map((_,i)=>`<span style="position:absolute;left:${(i*137)%92}%;font-size:20px;animation:fall ${2+(i%4)*.5}s ${i*.13}s infinite">${["🎉","⭐","💰","📱","🌟","💎","🏆","✨"][i%8]}</span>`).join("")}
    <div style="font-size:clamp(70px,20vw,88px);animation:pulse 1.4s infinite;filter:drop-shadow(0 0 28px gold)">🏆</div>
    <h1 style="font-size:clamp(28px,9vw,38px);font-weight:900;color:#ffd700;margin:0;letter-spacing:6px;animation:glow 1.8s infinite">PARABÉNS!</h1>
    <p style="color:#a78bfa;font-size:clamp(15px,4.5vw,20px);margin:4px 0 0;font-weight:600">${char.name}</p>
    <div class="stat-box" style="width:100%;border:2px solid rgba(255,215,0,.4)">
      <div style="text-align:center;color:rgba(255,255,255,.7);font-size:13px;margin-bottom:4px">Faturamento Total</div>
      <div style="text-align:center;color:#ffd700;font-size:clamp(28px,8vw,38px);font-weight:900;line-height:1">R$ ${total.toLocaleString("pt-BR")}</div>
      <div style="text-align:center;color:rgba(255,255,255,.5);font-size:13px;margin-top:4px">${rank}</div>
      <div style="border-top:1px solid rgba(255,255,255,.1);padding-top:10px;display:flex;flex-direction:column;gap:6px">
        ${lvResults.map(r=>`<div class="s-row"><span>${r.lv.name}</span><b style="color:#2ecc71">R$ ${r.earned.toLocaleString("pt-BR")}</b></div>`).join("")}
      </div>
    </div>
    <button class="btn-main" onclick="resetAndGoTitle()">🔄 Jogar Novamente</button>
    <button class="btn-ghost" onclick="showHistory()">📊 Ver Histórico</button>`;
  showScreen("victory");
}

function resetAndGoTitle(){total=0;lvResults=[];lvIdx=0;document.getElementById("btn-history").style.display="none";showScreen("title");}

// ══════════════════════════════════════════════════════════════
// LAUNCH GAME
// ══════════════════════════════════════════════════════════════
function launchGame(){char.name=document.getElementById("char-name").value.trim()||"Influencer";launchGameAt(0);}
function launchGameAt(li){
  stopPreview();lvIdx=li;initLevel(li);
  showScreen("game");
  resizeCanvas();
  if(animId)cancelAnimationFrame(animId);
  gameLoop._last=performance.now(); // avoid dt spike on first frame
  animId=requestAnimationFrame(gameLoop);
}

// ══════════════════════════════════════════════════════════════
// CUSTOMIZATION
// ══════════════════════════════════════════════════════════════
function buildColorDots(){
  function makeDots(id,colors,current,key){
    const el=document.getElementById(id);el.innerHTML="";
    colors.forEach(col=>{
      const d=document.createElement("div");d.className="dot"+(col===current?" active":"");d.style.background=col;
      if(col==="#ffffff")d.style.border="2px solid rgba(200,200,200,.4)";
      d.addEventListener("touchstart",e=>{e.preventDefault();char[key]=col;el.querySelectorAll(".dot").forEach(x=>x.classList.remove("active"));d.classList.add("active");updatePreview();},{passive:false});
      d.onclick=()=>{char[key]=col;el.querySelectorAll(".dot").forEach(x=>x.classList.remove("active"));d.classList.add("active");updatePreview();};
      el.appendChild(d);
    });
  }
  makeDots("skin-dots",SKINS,char.skin,"skin");
  makeDots("hair-dots",HAIRS,char.hair,"hair");
  makeDots("outfit-dots",OUTFITS,char.outfit,"outfit");
}
function selectGender(g){
  char.gender=g;
  document.getElementById("chip-female").classList.toggle("active",g==="female");
  document.getElementById("chip-male").classList.toggle("active",g==="male");
  const hsr=document.getElementById("hair-style-row");
  if(hsr) hsr.style.display=g==="female"?"block":"none";
  updatePreview();
}
function selectHairStyle(s){
  char.hairStyle=s;
  ["long","short","wavy","ponytail"].forEach(x=>{
    const btn=document.getElementById("hs-"+x);
    if(btn)btn.classList.toggle("active",x===s);
  });
  updatePreview();
}
function updatePreview(){char.name=document.getElementById("char-name").value.trim()||"Influencer";}

// ══════════════════════════════════════════════════════════════
// PREVIEW
// ══════════════════════════════════════════════════════════════
function startPreview(){
  stopPreview();let t3=0;
  const cv=document.getElementById("preview-canvas"),ctx=cv.getContext("2d");
  function frame(){
    ctx.clearRect(0,0,180,220);
    const bg=ctx.createLinearGradient(0,0,0,220);bg.addColorStop(0,"#0f0f30");bg.addColorStop(1,"#1e1060");
    ctx.fillStyle=bg;ctx.fillRect(0,0,180,220);
    ctx.strokeStyle="rgba(167,139,250,.07)";ctx.lineWidth=1;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(i*18,0);ctx.lineTo(i*18,220);ctx.stroke();}
    ctx.fillStyle="#33a853";ctx.fillRect(0,182,180,38);ctx.fillStyle="rgba(255,255,255,.2)";ctx.fillRect(0,182,180,3);
    for(let f=0;f<5;f++){ctx.font="9px Arial";ctx.fillText(["🌸","🌺","🌼"][f%3],f*35+4,183);}
    drawChar(ctx,90,176,char,false,t3,false,3,0,t3);t3+=.45;
    previewId=requestAnimationFrame(frame);
  }
  previewId=requestAnimationFrame(frame);
}
function stopPreview(){if(previewId){cancelAnimationFrame(previewId);previewId=null;}}

// ══════════════════════════════════════════════════════════════
// TITLE BUILD
// ══════════════════════════════════════════════════════════════
function buildTitle(){
  const se=document.getElementById("title-stars");
  for(let i=0;i<28;i++){
    const s=document.createElement("span");s.style.cssText=`position:absolute;left:${(i*137)%96}%;top:${(i*83)%88}%;font-size:${8+(i%4)*5}px;color:${["#f1c40f","#a78bfa","#2ecc71","#3498db"][i%4]};animation:twink ${1.2+(i%4)*.6}s ${i*.1}s infinite;pointer-events:none`;
    s.textContent=["✦","★","◆","●"][i%4];se.appendChild(s);
  }
  const ll=document.getElementById("lv-list");
  LEVELS.forEach(l=>{
    const d=document.createElement("div");d.className="lv-card";
    d.innerHTML=`<span style="font-size:18px">${l.name.split(" ").pop()}</span><div style="flex:1"><div style="color:#fff;font-size:clamp(11px,3.5vw,13px);font-weight:600">Nível ${l.id}: ${l.name}</div><div style="color:rgba(255,255,255,.5);font-size:clamp(10px,2.8vw,11px)">${l.desc}</div></div><div style="text-align:right"><div style="color:#2ecc71;font-size:12px;font-weight:700">R$ ${(l.camps*150).toLocaleString("pt-BR")}</div><div style="color:rgba(255,255,255,.4);font-size:10px">${l.camps} camp.</div></div>`;
    ll.appendChild(d);
  });
}

// ══════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════
buildTitle();
setupJoystick();
setupJump();
setupGlobalTouch();
resizeCanvas();
showScreen("title");
// Prevent double-tap zoom on iOS
let lastTouch=0;
document.addEventListener("touchend",e=>{
  const now=Date.now();if(now-lastTouch<350){e.preventDefault();}lastTouch=now;
},{passive:false});

// ── Service Worker ─────────────────────────────────────────
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('sw.js')
      .then(r=>console.log('SW ok'))
      .catch(e=>console.log('SW err',e));
  });
}

// ── PWA Install Prompt ─────────────────────────────────────
let _iPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); _iPrompt=e;
  document.getElementById('pwa-banner')?.classList.add('show');
});
window.addEventListener('appinstalled',()=>{
  document.getElementById('pwa-banner')?.classList.remove('show');
  _iPrompt=null;
});
function installApp(){
  if(!_iPrompt) return;
  _iPrompt.prompt();
  _iPrompt.userChoice.then(()=>{
    _iPrompt=null;
    document.getElementById('pwa-banner')?.classList.remove('show');
  });
}
</script>

<style>
#pwa-banner{
  display:none;position:fixed;
  bottom:max(14px,env(safe-area-inset-bottom));
  left:12px;right:12px;z-index:9999;
  background:linear-gradient(135deg,#1e0a50,#2d1472);
  border:1px solid rgba(167,139,250,.5);border-radius:18px;
  padding:14px 16px;align-items:center;gap:12px;
  box-shadow:0 8px 40px rgba(0,0,0,.7);
  animation:slideUp .4s ease-out;
}
#pwa-banner.show{display:flex}
@keyframes slideUp{from{transform:translateY(120%);opacity:0}to{transform:translateY(0);opacity:1}}
#pwa-banner .pi{font-size:32px;flex-shrink:0}
#pwa-banner .pt{flex:1}
#pwa-banner .pt b{color:#fff;font-size:14px;display:block}
#pwa-banner .pt span{color:rgba(255,255,255,.6);font-size:12px}
#pwa-banner .pb{
  background:linear-gradient(135deg,#a78bfa,#7c3aed);border:none;
  border-radius:12px;color:#fff;padding:10px 16px;
  font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap;
  box-shadow:0 4px 14px rgba(124,58,237,.5);font-family:inherit;
}
#pwa-banner .pc{
  background:none;border:none;color:rgba(255,255,255,.4);
  font-size:22px;cursor:pointer;padding:0 4px;flex-shrink:0;line-height:1;
}
</style>
<div id="pwa-banner">
  <div class="pi">📱</div>
  <div class="pt"><b>Instalar como App</b><span>Jogue offline, na tela inicial!</span></div>
  <button class="pb" onclick="installApp()">Instalar</button>
  <button class="pc" onclick="document.getElementById('pwa-banner').classList.remove('show')">×</button>
</div>
</body>
</html>

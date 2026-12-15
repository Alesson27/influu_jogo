'use strict'
const tg = window.Telegram?.WebApp
const inside = Boolean(tg?.initData)
const get = id => document.getElementById(id)
let current = 'title'

function clearKeys(){
  for(const key of Object.keys(keys))keys[key]=false
  document.querySelectorAll('.pressed').forEach(el=>el.classList.remove('pressed'))
}
function playing(){return current==='game' && gs && !gs.dead && !gs.win}
function togglePause(){
  if(!playing())return
  clearKeys()
  gs.paused=!gs.paused
  get('break').classList.toggle('hidden',!gs.paused)
  gameLoop._last=performance.now()
}
function background(){
  clearKeys()
  if(playing()&&!gs.paused) togglePause()
}
function back(){
  if(current==='game') togglePause()
  else if(current!=='title')goHome()
}
function screenChanged(name){
  current=name
  clearKeys()
  stopPreview()
  get('break').classList.add('hidden')
  get('scr-'+name).scrollTop=0
  if(inside&&tg.isVersionAtLeast('6.1')){
    if(name==='title')tg.BackButton.hide()
    else tg.BackButton.show()
  }
}
function goHome(){showScreen('title')}
function earnings(state){
  return Math.max(0,state.col*150+state.bonusEarned-state.pitFalls*150)
}
function finishLevel(index,earned){
  lvResults[index]={lv:LEVELS[index],earned,col:gs.col}
  total=lvResults.reduce((sum,r)=>sum+r.earned,0)
  get('btn-history').style.display='block'
}
if(inside){
  tg.ready()
  tg.expand()
  if(tg.isVersionAtLeast('6.1'))tg.BackButton.onClick(back)
  if(tg.isVersionAtLeast('7.7'))tg.disableVerticalSwipes()
  tg.onEvent('viewportChanged',resizeCanvas)
  tg.onEvent('deactivated',background)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)background()})
window.addEventListener('blur',background)
buildTitle()
setupJoystick()
setupJump()
setupGlobalTouch()
showScreen('title')

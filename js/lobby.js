import {scenes,readProfile,readScene,selectScene,signed} from './profile.js'
if(!['live','mark','studio'].some(k=>new URLSearchParams(location.search).has(k))){
  import('./title.js')
  const modes=document.querySelectorAll('[data-mode]')
  for(const button of modes)button.onclick=()=>{
    const full=button.dataset.mode==='full'
    for(const b of modes)b.setAttribute('aria-pressed',String(b===button))
    document.querySelector('#rule').textContent=full?'双金 · 仅暗杠 · 只可自摸':'单金 · 可碰杠 · 可抢杠胡'
    document.querySelector('.start').href='./?live&play=1&mode='+button.dataset.mode
  }
  const cards=document.querySelector('#scene-cards')
  function render(){
    const selected=readScene(),scene=scenes.find(s=>s.id===selected)
    document.body.dataset.scene=selected
    for(const b of cards.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.scene===selected))
    document.querySelector('#selected-scene').textContent=scene.name
    const p=readProfile()
    document.querySelector('#points').textContent=signed(p.points)
    document.querySelector('#rounds').textContent=p.rounds
    document.querySelector('#wins').textContent=p.wins
  }
  for(const s of scenes){
    const b=document.createElement('button');b.dataset.scene=s.id
    b.title=s.name+' · '+s.description;b.setAttribute('aria-label',b.title)
    b.onclick=()=>{selectScene(s.id);render()};cards.append(b)
  }
  addEventListener('pageshow',render);render()
}

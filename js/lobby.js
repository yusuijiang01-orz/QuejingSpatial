import {scenes,readProfile,readScene,selectScene,signed} from './profile.js'
if(!['live','mark','studio'].some(k=>new URLSearchParams(location.search).has(k))){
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
    b.innerHTML='<span class="swatch"></span><span><strong>'+s.name+'</strong><small>'+s.description+'</small></span><i aria-hidden="true">✓</i>'
    b.onclick=()=>{selectScene(s.id);render()};cards.append(b)
  }
  addEventListener('pageshow',render);render()
}

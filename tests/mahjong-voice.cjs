const {test}=require('node:test')
const assert=require('node:assert/strict')

test('tile voices pronounce Chinese numerals and flower names naturally',async()=>{
  const v=await import('../src/mahjong-voice.js')
  assert.equal(v.spokenTileName(1),'一万')
  assert.equal(v.spokenTileName(9),'九万')
  assert.equal(v.spokenTileName(10),'一筒')
  assert.equal(v.spokenTileName(19),'一条')
  assert.equal(v.spokenTileName(28),'东风')
  assert.equal(v.spokenTileName(34),'白板')
  assert.equal(v.spokenTileName(35),'梅花')
  assert.equal(v.spokenTileName(42),'冬')
})

test('discard, flower, pong, kong and win events each have a voice phrase',async()=>{
  const v=await import('../src/mahjong-voice.js')
  assert.equal(v.speechForEvent({type:'discard',tile:1}),'一万')
  assert.equal(v.speechForEvent({type:'discard',tile:10}),'一筒')
  assert.equal(v.speechForEvent({type:'discard',tile:19}),'一条')
  assert.equal(v.speechForEvent({type:'flower',tile:35}),'补花，梅花')
  assert.equal(v.speechForEvent({type:'pong'}),'碰')
  assert.equal(v.speechForEvent({type:'open-kong'}),'明杠')
  assert.equal(v.speechForEvent({type:'concealed-kong'}),'暗杠')
  assert.equal(v.speechForEvent({type:'added-kong'}),'补杠')
  assert.equal(v.speechForEvent({type:'self-draw-win'}),'自摸，胡了')
  assert.equal(v.speechForEvent({type:'rob-kong'}),'抢杠胡')
  assert.equal(v.speechForEvent({type:'opening-win',kind:'heavenly'}),'天胡')
  assert.equal(v.speechForEvent({type:'opening-win',kind:'rob-gold'}),'抢金胡')
  assert.equal(v.speechForEvent({type:'wall-exhausted'}),'流局')
  assert.equal(v.speechForEvent({type:'start'}),'')
})

test('winning hand summary exposes the winning pattern, hand, melds and flowers',async()=>{
  const v=await import('../src/mahjong-voice.js')
  const summary=v.winningHandDescription({
    winner:2,winResult:{kind:'seven-pairs'},
    players:[
      {seat:0,hand:[],melds:[],flowers:[]},
      {seat:1,hand:[],melds:[],flowers:[]},
      {seat:2,hand:[1,1,10,10,19,19,28,28],melds:[{type:'pong',tile:7},{type:'kong',tile:32}],flowers:[35]},
      {seat:3,hand:[],melds:[],flowers:[]}
    ]
  })
  assert.match(summary,/西家 · 七大对/)
  assert.match(summary,/一万/)
  assert.match(summary,/碰七万/)
  assert.match(summary,/杠红中/)
  assert.match(summary,/梅花/)
})

import { tileInfo, tileName } from './longyan-rules.js'

const numerals=['零','一','二','三','四','五','六','七','八','九']
const flowers=['','梅花','兰花','竹','菊花','春','夏','秋','冬']
const seats=['东','南','西','北']
const patterns={
  heavenly:'天胡','rob-gold':'抢金胡','three-gold':'三金倒','gold-draw':'金倒',
  standard:'平胡','seven-pairs':'七大对','thirteen-orphans':'十三幺',
  'single-tour':'单游','double-tour':'双游','triple-tour':'三游','rob-kong':'抢杠胡'
}

export function spokenTileName(tile){
  const info=tileInfo(tile)
  if(!info)return '未知牌'
  if(info.kind==='suited')return numerals[info.rank]+['万','筒','条'][info.suit]
  if(info.kind==='flower')return flowers[tile-34]
  return tileName(tile)
}

export function speechForEvent(event){
  if(!event)return ''
  switch(event.type){
    case 'discard': return spokenTileName(event.tile)
    case 'flower': return '补花，'+spokenTileName(event.tile)
    case 'pong': return '碰'
    case 'open-kong': return '明杠'
    case 'concealed-kong': return '暗杠'
    case 'added-kong': return '补杠'
    case 'self-draw-win': return '自摸，胡了'
    case 'rob-kong': return '抢杠胡'
    case 'opening-win': return event.kind==='heavenly'?'天胡':'抢金胡'
    case 'wall-exhausted': return '流局'
    default: return ''
  }
}

export function winPatternName(result){
  if(!result)return '胡牌'
  return patterns[result.kind]||patterns[result.pattern]||'胡牌'
}

export function winningHandDescription(snapshot){
  if(!snapshot||snapshot.winner==null)return ''
  const player=snapshot.players?.[snapshot.winner]
  if(!player)return ''
  const hand=player.hand.slice().sort((a,b)=>a-b).map(spokenTileName).join('  ')
  const melds=player.melds.map(m=>(m.type==='pong'?'碰':'杠')+spokenTileName(m.tile)).join('、')||'无'
  const flowers=player.flowers.map(spokenTileName).join('、')||'无'
  return `${seats[player.seat]}家 · ${winPatternName(snapshot.winResult)}
手牌：${hand}
副露：${melds}
花牌：${flowers}`
}

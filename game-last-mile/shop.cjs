// Pure shop configuration. Supply actual inventory and eligible cards from the game.
const templates={
 mixed:[['share',1],['video',2],['share',1],['video',1],['share',2],['video',2]],
 coins:[['share',2],['share',1],['share',1],['coin',1],['coin',1],['coin',3]]
}
const defaults={layout:{top:['balance','title','resetClock'],middle:{columns:3,rows:2},bottom:'refreshShop'},templates,minimumDouble:1,discountSlotsIfCoins:1,rates:[5,6,7],hot:{enabled:false,days:7,minClaims:20,maxLabels:1},slots:6}
function price(base,rate=10){
 if(!Number.isSafeInteger(base)||base<=0||!Number.isInteger(rate)||rate<1||rate>10)throw Error('invalid price')
 return Math.round(base*rate/10)
}
function shelf(cards,config=defaults,random=Math.random){
 if(cards.length!==6||new Set(cards.map(c=>c.id)).size!==6)throw Error('need six unique card IDs')
 if(cards.some(c=>!c.id||!['share','video','coin'].includes(c.channel)||!Number.isSafeInteger(c.count)||c.count<1||(c.channel!=='coin'&&(!Number.isSafeInteger(c.required)||c.required<1))))throw Error('check channel, quantity and condition')
 if(!cards.some(c=>c.channel!=='coin'&&c.count===2&&c.required===1))throw Error('reserve a double reward slot before drawing other cards')
 const pick=a=>a[Math.floor(random()*a.length)]
 const coins=cards.filter(c=>c.channel==='coin')
 const discount=coins.length?pick(coins):null
 const rate=discount?pick(config.rates):10
 const candidates=cards.filter(c=>c!==discount&&c.count===1&&c.uniqueClaims>=config.hot.minClaims).sort((a,b)=>b.uniqueClaims-a.uniqueClaims)
 const top=config.hot.enabled&&candidates[0]?.uniqueClaims>candidates[1]?.uniqueClaims?candidates[0]:config.hot.enabled&&candidates.length===1?candidates[0]:null
 return cards.map(c=>{
  const sale=c===discount
  const superValue=sale||(c.channel!=='coin'&&c.count===2&&c.required===1)
  return {...c,rate:sale?rate:null,pay:c.channel==='coin'?price(c.base,sale?rate:10):null,superValue,hot:c===top}
 })
}
module.exports={defaults,shelf,price}

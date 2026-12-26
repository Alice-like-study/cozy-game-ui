const fs=require('node:fs')
function layout(w=402,h=874,top=0,bottom=0){
 if(![w,h,top,bottom].every(Number.isFinite)||w<=0||top<0||bottom<0||h<=top+bottom)throw Error('检查窗口与安全区')
 const scale=Math.min(w/402,(h-top-bottom)/874)
 const ox=(w-402*scale)/2,oy=top+(h-top-bottom-874*scale)/2
 const rect=([x,y,width,height])=>[ox+x*scale,oy+y*scale,width*scale,height*scale]
 return {base:[402,874],scale,origin:[ox,oy],loading:{titleCenters:[126,94,149,170].map(y=>oy+y*scale),bottomReserve:164*scale,bar:rect([65,738,272,13]),statusY:oy+774*scale,errorY:oy+798*scale,retry:rect([106,821,190,44])},home:{top:rect([12,20,378,60]),left:rect([8,140,62,400]),right:rect([332,140,62,400]),theme:rect([42,600,318,68]),start:rect([86,694,264,68]),nav:rect([0,780,402,94])},dialog:{bounds:rect([20,100,362,690]),close:rect([338,100,44,44]),actions:rect([36,710,330,60])},shop:{columns:3,rows:2},settlement:{primary:rect([96,700,210,60])}}
}
module.exports=layout
if(require.main===module){
 const config=layout(...process.argv.slice(2).map(Number))
 fs.writeFileSync('game-layout.json',JSON.stringify(config,null,2),{flag:'wx'})
}

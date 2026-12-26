const fs=require('node:fs'),path=require('node:path')
const layout=require('../game-layout-config/layout.cjs')
const root=path.resolve(process.argv[2]||'.')
const pages={
 loading:['ready>home','error>retry','retry>loading'],
 home:['gear>settings','balance>supply','start>play','resume>play','levels>levels','collection>collection','theme>theme','shop>shop','checkin>checkin','tasks>tasks','invite>invite','club>platform','share>share','switch>collection','news>activity'],
 settings:['close>origin','more>preferences','help>help','feedback>feedback','reset>confirm','restore>confirm','backup>save'],
 routes:['level>play','collection>detail','theme>intro','enterTheme>play','back>origin'],
 supply:['get>shop','cancel>origin','success>origin'],
 shop:['claim>receipt','refresh>shop','cancel>shop','close>origin'],
 rewards:['claim>receipt','extra>receipt','close>origin','invite>share','cancel>origin'],
 pause:['continue>play','restart>confirm','quit>home','skip>confirm'],
 win:['next>play','last>levels','event>theme','share>share','exit>home'],
 loss:['revive>play','extraTime>play','decline>result','restart>play','exit>home']
}
const pick=process.argv[3]
if(pick&&!Object.hasOwn(pages,pick))throw Error('Unknown module')
const dir=path.join(root,'game-last-mile')
fs.mkdirSync(dir,{recursive:true})
const configs={layout:layout(),pages,rules:{dayOffsetMinutes:480,loading:{firstFrame:[],optional:[],themes:[]},shop:{...require('./shop.cjs').defaults,channels:[],round:0,pool:[],resetHour:0},sign:{days:7,miss:'restart',packs:[]},tasks:[],invites:[],save:['preferences','level','session','inventory','collection','claims','shopBatch','activity','settledRounds']}}
for(const [key,obj] of Object.entries(pick?{[pick]:{actions:pages[pick],layout:configs.layout[pick],rules:configs.rules}}:configs)){
 const file=path.join(dir,key+'.json')
 if(fs.existsSync(file)){console.log('保留已有文件',key);continue}
 fs.writeFileSync(file,JSON.stringify(obj,null,2),{flag:'wx'})
 console.log('已生成',key)
}


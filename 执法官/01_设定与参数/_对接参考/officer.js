function createOfficer(pack){
const p=pack.parameters,done=new Set(),held=new Map()
let s={...p,hour:7,pending:0,cases:0,action:'喂食',location:'执法者的家',message:'开始早班'}
function view(){return {...s,radius:p.vision+(s.trust>=60&&s.satiety>=40?2+Math.floor(s.training/5):0),day:1+Math.floor(s.hour/24)}}
function show(a,m){s.action=a;s.message=m;return view()}
function add(k,n){s[k]=Math.max(0,Math.min(100,s[k]+n))}
function event({id,type,target,distance=0,confirmed=false,repeat=false}){
if(type==='feed'){add('satiety',30);return show('喂食','补充狗粮')}
if(type==='pet'){add('trust',3);return show('抚摸警犬','三颗头都想被摸一下')}
if(type==='train'&&s.energy>=5){add('energy',-5);s.training=Math.min(10,s.training+1);return show('训练','完成跳跃训练')}
if(!id||!target||!['theft','prank','damage'].includes(type))return show('待机','缺少有效事件或目标')
if(done.has(id))return show('待机','已结案，不重复计奖')
if(distance>view().radius)return show('奔跑','超出视野，先接近目标')
if(type==='damage'){
if(s.energy<8)return show('坐下','体力不足')
add('energy',-8);done.add(id);s.pending+=p.repairPay;return show('修复',target+' 已修复')}
if(!confirmed)return show('观察扫描','先核实线索')
if(type==='prank'&&!repeat)return show('观察扫描','首次扰民，口头提醒')
if((held.get(target)||0)>s.hour)return show('待机','目标仍受限制')
if(s.energy<12)return show('坐下','体力不足')
done.add(id);held.set(target,s.hour+p.hold);s.cases++;s.pending+=p.bonus;add('energy',-12);add('crisis',-5)
return show('抓捕上铐',target+' 已上铐，限制行动 '+p.hold+' 小时')}
function tick(){
let h=++s.hour%24,row=pack.schedule.find(x=>x[0]<=h&&h<x[1]);s.location=row[2]
if(h===17){s.cash+=s.pending+p.salary;s.pending=0;if(!s.cases)add('crisis',4);s.cases=0}
if(row[3]==='行走'){add('energy',-3);add('satiety',-5);if(s.satiety<40)add('trust',-2)}
if(h===7)add('satiety',30)
if(row[3]==='坐下'||row[3]==='睡眠')add('energy',h<7?18:10)
return show(row[3],row[4])}
return {tick,event,view,restricted:name=>(held.get(name)||0)>s.hour}
}
if(typeof module!=='undefined')module.exports=createOfficer;
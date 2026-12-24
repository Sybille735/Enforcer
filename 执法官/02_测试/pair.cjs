const assert=require('node:assert/strict'),create=require('../01_设定与参数/_对接参考/officer.js'),pack=require('../执法官_rolepack_v5.json')
let o=create(pack),ev={id:'flour',type:'theft',target:'小偷'}
assert.equal(o.view().radius,10)
assert.equal(o.event({...ev,distance:11}).action,'奔跑')
assert.equal(o.event(ev).action,'观察扫描')
ev.confirmed=true
assert.equal(o.event(ev).action,'抓捕上铐')
assert(o.restricted('小偷'));assert.equal(o.event(ev).pending,8)
assert.equal(o.event({id:'window',type:'damage',target:'食堂'}).pending,13)
o.tick();assert(o.restricted('小偷'));o.tick();assert(!o.restricted('小偷'))
for(let j=0;j<8;j++)o.tick()
assert.equal(o.view().cash,75);assert.equal(o.view().pending,0)
let trouble={id:'night',type:'prank',target:'捣蛋鬼',confirmed:true}
assert.equal(o.event(trouble).action,'观察扫描')
assert.equal(o.event({...trouble,repeat:true}).action,'抓捕上铐')
console.log('PASS: range, evidence, cuffs, duplicate, repair, release, pay, prank')

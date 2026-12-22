const fs=require('fs'),vm=require('vm'),assert=require('assert');
const els=new Map(),handlers={};let store={};
const dom={querySelector:s=>{if(!els.has(s))els.set(s,{innerHTML:'',textContent:'',classList:{add(){},remove(){}},value:'',showModal(){},close(){},addEventListener(){}});return els.get(s)},addEventListener:(type,fn)=>handlers[type]=fn};
const ctx=vm.createContext({document:dom,localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},window:{scrollTo(){}},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,console});
vm.runInContext(fs.readFileSync('dist/app.js','utf8'),ctx);
const run=expr=>vm.runInContext(expr,ctx);
const click=(action,id,delta)=>handlers.click({target:{closest:()=>({dataset:{action,id,delta},disabled:false})}});
assert.match(run('today()'),/^\d{4}-\d{2}-\d{2}$/);
assert.equal(run('sum(defaultSelection).price'),65);
for(let name of ['dashboard','builder','plans','health','orders','kitchen','mcp']) {run('setView("'+name+'")');assert.ok(dom.querySelector('#app').innerHTML.length>1500,name+' missing');}
run('setView("builder")');const before=run('sum(state.selection).price');click('quantity','egg',1);assert.equal(run('sum(state.selection).price'),before+10);
dom.querySelector('#mealDate').value=run('today()');dom.querySelector('#slot').value='Dinner';dom.querySelector('#mode').value='Pickup';
const n=run('state.orders.length');click('schedule');assert.equal(run('state.orders.length'),n+1);const order=run('state.orders.at(-1).id');assert.equal(run('state.orders.at(-1).status'),'scheduled');run('setView("kitchen")');click('kitchen-next',order);assert.equal(run('state.kitchenStatus[state.orders.at(-1).id]'),'Preparing');click('kitchen-next',order);assert.equal(run('state.kitchenStatus[state.orders.at(-1).id]'),'Ready');click('consume',order);assert.equal(run('state.orders.at(-1).status'),'consumed');
run('setView("mcp")');dom.querySelector('#mcpQuery').value='test';click('mcp-search');click('mcp-menu','DEMO-KITCHEN-01');click('mcp-add','rice');click('mcp-review');assert.equal(run('state.mcpStage'),3);assert.equal(run('state.mcpLogs.length'),4);
run('setView("plans")');dom.querySelector('#plannerBudget').value=4250;dom.querySelector('#plannerPreference').value='veg';click('generate-plan');assert.equal(run('state.planner.meals.length'),3);assert.ok(run('state.planner.meals.every(m=>Object.keys(m).every(id=>menuMap[id].veg))'));assert.ok(run('state.planner.total<=state.budget/30'));
console.log('PASS: 7 screens render; component pricing, scheduling, kitchen prep, consumed meals, mock MCP trace, vegetarian budget planner.');

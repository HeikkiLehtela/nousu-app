require('./lib')('esimerkki',async({p,c,t,ok,shot})=>{
await c('demo');await shot('d1');await p.locator('main').evaluate(m=>m.scrollTop=9999);await shot('d2');await c('sh','[data-t=time]');await shot('d3');const tx=await t('#dlg');ok(tx.includes('20 min')&&tx.includes('30 min'),'aikavaihtoehdot');await c('begin','[data-m="20"]');const N=+(await t('.w .dim')).split('/')[1].match(/\d+/)[0];ok(N<15&&N>=5,'lyhennetty '+N);
await c('dw','[data-d="1"]');await c('done');ok((await t('.duel')).startsWith('1'),'haamu: parempi');await c('done');await c('sel',':not(.d)').catch(()=>{});await shot('d4');
for(let i=0;i<30;i++){if(await p.locator('[data-a=done]').count())await c('done');else if(await p.locator('[data-a=goto].go').count())await c('goto','.go');else break}
await shot('d5');await c('sh','.go');ok(!(await t('#dlg')).includes('Muuta myös'),'lyhennys ei koske ohjelmaan');await shot('d6');await c('save');
await c('tab','[data-t=k]');await shot('d7');await c('ex');await shot('d8');await c('met','[data-k=w]');await c('rng','[data-k="0"]');await c('tab','[data-t=h]');await shot('d9');await c('sh','.on');ok(await p.locator('#dlg[open]').count()===1,'kalenterin päivä avautuu');await c('close');
await c('real');ok(await p.locator('[data-a=tpl]').count()===4,'esimerkki ei tallennu')},{w:360});

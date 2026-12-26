require('./lib')('treeni',async({p,c,t,ok,shot})=>{
await shot('n1');await c('tpl','[data-i="0"]');await c('begin');await shot('n2');
await c('sh','[data-t=end]');ok((await t('#dlg')).includes('Et ole vielä'),'Lopeta avaa valikon ilman sarjoja');await shot('n3');
await c('drop');ok((await t('h1')).includes('Työntö')&&await p.locator('[data-a=begin]').count(),'tyhjän treenin voi poistaa');
await p.reload();ok(!await p.locator('[data-a=resume]').count(),'poisto säilyy');
await c('begin');await c('done');ok((await t('#toast')).includes('Lisää kilot'),'kilot vaaditaan');
await p.fill('#sw','60');await c('done');ok(await p.locator('.sr.d').count()===1,'kilot + heti Sarja tehty');await c('sel','.d');await c('undone');await p.fill('#sw','80');await p.locator('#sw').blur();ok((await p.locator('.sr').first().innerText()).includes('80'),'paino periytyy');
await c('dw','[data-d="1"]');ok(await p.inputValue('#sw')==='82,5','plus 2,5');ok((await p.locator('.sr').first().innerText()).includes('82,5'),'plus periytyy');
await c('dw','[data-d="-1"]');await c('dr','[data-d="1"]');ok(await p.inputValue('#sr')==='7','toisto plus');
await c('done');ok(await p.locator('.sr.d').count()===1,'sarja tehty');ok(await p.locator('#rest.on').count()===1,'lepo käy');await shot('n4');
// napautus syöttökentästä suoraan Sarja tehty -painikkeeseen
await p.fill('#sr','5');await c('done');ok((await p.locator('.sr.d').nth(1).innerText()).includes('× 5'),'syöttö + tehty ilman välivaihetta');
await c('sh','[data-t=end]');await c('pause');ok((await t('main')).includes('keskeytetty'),'keskeytys');ok(!await p.locator('#rest.on').count(),'lepo pysähtyy');await shot('n5');
await p.reload();await c('resume');ok(await p.locator('.sr.d').count()===2,'jatkuu samasta kohdasta');
await c('sel','.d');await c('undone');ok(await p.locator('.sr.d').count()===1,'sarjan peruminen');await c('done');
await c('wset');ok(await p.locator('.sr,.now').count()===5,'lisää sarja');await c('sel',' >> nth=-1');await c('sx');ok(await p.locator('.sr,.now').count()===4,'poista sarja');await c('undo');ok(await p.locator('.sr,.now').count()===5,'kumoa');
await c('sh','[data-t=wex]');await shot('n6');await c('wswap');await shot('n7');await p.fill('#pq','käsip');await c('pick');ok(await p.locator('#strip [data-a=goto]').count()===6,'vaihto säilyttää tehdyt sarjat');
await c('sh','[data-t=wex]');await c('wdel');ok(await p.locator('#strip [data-a=goto]').count()===5,'liikkeen poisto');
await c('wadd');await c('pick');await c('pick',' >> nth=2');await c('picked');ok(await p.locator('#strip [data-a=goto]').count()===7,'kaksi liikettä kerralla');
await c('back');await c('drop');await c('undo');ok(await p.locator('[data-a=resume]').count()===1,'poiston voi kumota');
await c('sh','[data-t=end]');await c('upd');await shot('n8');await c('save');ok((await t('#toast')).includes('10 metriä'),'tallennus ja metrit');
await c('tab','[data-t=o]');await c('goday',' >> nth=0');ok(await p.locator('.dr').count()===7,'ohjelma päivittyi treenistä');
await c('tab','[data-t=h]');await c('sh','[data-t=ses]');await shot('n9');await c('edit');await c('sel');await p.fill('#sr','9');await c('saveEdit');await c('sh','[data-t=ses]');ok((await t('#dlg')).includes('× 9'),'vanhan muokkaus');
await c('sdel');ok((await t('main')).includes('Ei treenejä'),'vanhan poisto');await c('undo');ok(await p.locator('[data-t=ses]').count()>0,'poiston kumous');await p.reload();await c('tab','[data-t=h]');ok(await p.locator('[data-t=ses]').count()>0,'säilyy latauksen yli');
await c('tab','[data-t=t]');await c('begin','[data-d=""]');await c('wadd');await c('pick');await c('picked');ok(await p.locator('.now').count()===1,'tyhjä treeni');});

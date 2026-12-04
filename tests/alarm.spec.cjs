const {test,expect}=require('@playwright/test');
const app='/compagnon-omra/';
test('alerte privée, position ponctuelle et clôture synchronisée',async({browser,baseURL})=>{
  test.setTimeout(90000);
  const a=await browser.newContext({baseURL,permissions:['geolocation'],geolocation:{latitude:24.469,longitude:39.611,accuracy:9}});
  const b=await browser.newContext({baseURL});
  await b.addInitScript(()=>{
    window.alarmTones=0;
    window.AudioContext=class {
      state='running';currentTime=0;destination={};
      createOscillator(){return {frequency:{},connect(){},start(){window.alarmTones++;},stop(){}};}
      createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}};}
    };
    if(window.Notification)Object.defineProperty(Notification,'requestPermission',{value:async()=>'denied',configurable:true});
  });
  await a.addInitScript(()=>{
    window.gpsLog=[];
    for(const key of ['getCurrentPosition','watchPosition']){
      const gps=navigator.geolocation,original=gps[key].bind(gps);
      gps[key]=(ok,fail,options)=>original(value=>{window.gpsLog.push(key+' ok');ok(value);},
        err=>{window.gpsLog.push(key+' '+err.code+' '+err.message);fail?.(err);},options);
    }
  });
  const p=await a.newPage(),q=await b.newPage();
  try{
    await p.goto(app+'#aujourdhui');await p.locator('#family-name').fill('Test égaré');await p.locator('#family-join-only').click();
    await expect(p.locator('#family-group')).toBeVisible();
    const group=await p.evaluate(()=>JSON.parse(localStorage.getItem('omra-family-1')).room);
    await q.goto(app+'#famille/'+group);await q.locator('#family-name').fill('Test proche');await q.locator('#family-join-only').click();
    await expect(q.locator('#family-group')).toBeVisible();
    await q.locator('#alarm-enable').click();
    await expect.poll(()=>q.evaluate(()=>window.alarmTones)).toBe(3);
    const config=await q.evaluate(async()=>{
      const s=JSON.parse(localStorage.getItem('omra-family-1')),headers={apikey:familyKey,'Content-Type':'application/json','x-omra-room':s.room,'x-omra-member':s.writer};
      const endpoint=familyApi.replace('/rest/v1/','/functions/v1/family-alarm');
      const response=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({op:'config'})});
      const body=await response.json();return {code:response.status,valid:/^[A-Za-z0-9_-]{87}$/.test(body.key),privateKey:!!body.d};
    });
    expect(config).toEqual({code:200,valid:true,privateKey:false});
    await p.bringToFront();
    await p.evaluate(()=>{location.hash='hotel';});
    const alarm=p.locator('header #alarm-send');
    for(const label of ['Alerte','تنبيه']){
      await expect(alarm).toHaveText(label);
      const button=await alarm.boundingBox();
      const row=await p.locator('header .header-row').boundingBox();
      expect(button.x).toBeCloseTo(row.x);
      expect(button.y+button.height).toBeLessThan(row.y);
      await p.locator('#language-toggle').click();
    }
    p.once('dialog',d=>d.accept());await alarm.click();
    await a.setGeolocation({latitude:24.469,longitude:39.611,accuracy:9});
    await expect(p.locator('#alarm-inbox')).toContainText('Ma famille',{timeout:18000});
    await expect(p.locator('#alarm-inbox a').first()).toHaveAttribute('href',/24\.469,39\.611/,{timeout:20000});
    await q.bringToFront();
    await q.evaluate(()=>navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:{type:'omra-alarm'}})));
    await expect(q.locator('#alarm-inbox')).toContainText('Test égaré',{timeout:15000});
    await expect(q.locator('#alarm-inbox a').last()).toHaveAttribute('href',/travelmode=walking/);
    await q.getByRole('button',{name:'Voir sur la carte familiale'}).click();
    await expect(q.locator('#family-map .map-alarm')).toHaveCount(1);
    await expect.poll(()=>q.evaluate(()=>window.alarmTones)).toBeGreaterThan(3);
    await q.getByRole('button',{name:'Couper cette sonnerie'}).click();
    await expect(q.getByRole('button',{name:'Couper cette sonnerie'})).toHaveCount(0);
    await p.bringToFront();await p.getByRole('button',{name:'On m’a retrouvé'}).click();
    await expect(p.locator('#alarm-inbox')).toBeHidden();
    await q.reload();await expect(q.locator('#family-group')).toBeVisible();
    await expect(q.locator('#alarm-inbox')).toBeHidden();
    await q.bringToFront();
    await q.evaluate(()=>Object.defineProperty(navigator,'geolocation',{configurable:true,value:{
      getCurrentPosition(_ok,fail){fail({code:1});}
    }}));
    q.once('dialog',d=>d.accept());await q.locator('#alarm-send').click();
    await expect(q.locator('#alarm-status')).toContainText('Position indisponible',{timeout:15000});
    await p.bringToFront();await p.reload();
    await expect(p.locator('#alarm-inbox')).toContainText('Test proche');
    await expect(p.locator('#alarm-inbox')).toContainText('Position GPS en attente');
    await expect(p.locator('#alarm-inbox a')).toHaveCount(0);
  }catch(err){console.log('Alert state',await p.locator('#alarm-status').textContent(),await q.locator('#alarm-setup-status').textContent(),await p.evaluate(()=>[document.visibilityState,window.gpsLog]));throw err;}finally{
    for(const page of [q,p])if(await page.locator('#family-exit').isVisible()){
      page.once('dialog',d=>d.accept());await page.locator('#family-exit').click();await expect(page.locator('#family-join-only')).toBeVisible();
    }
    await Promise.all([a.close(),b.close()]);
  }
});

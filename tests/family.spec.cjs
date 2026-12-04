const {test,expect}=require('@playwright/test');
test('le refus du GPS laisse le groupe accessible et reste respecté après réouverture',async({page})=>{
  let uploads=0;
  await page.addInitScript(()=>Object.defineProperty(navigator,'geolocation',{value:{
    getCurrentPosition(_ok,fail){fail({code:1});},
    watchPosition(_ok,fail){setTimeout(()=>fail({code:1}),0);return 1;},clearWatch(){}
  }}));
  await page.route('**/rest/v1/omra_*',route=>{
    const req=route.request(),read=req.method()==='GET';
    if(req.method()==='POST'&&req.url().includes('omra_positions'))uploads++;
    return route.fulfill({status:read?200:204,contentType:'application/json',body:read?'[]':''});
  });
  await page.goto('/compagnon-omra/#aujourdhui');
  await page.locator('#family-name').fill('Test refus');
  await page.locator('#family-join-button').click();
  await expect(page.locator('#family-group')).toBeVisible();
  await expect(page.locator('#family-message')).toContainText('Localisation refusée');
  await page.reload();
  await expect(page.locator('#family-sharing')).toContainText('Activer le partage continu');
  expect(uploads).toBe(0);
});
test('deux téléphones partagent programme et GPS, puis retirent la position',async({browser,baseURL})=>{
  test.setTimeout(100000);
  const a=await browser.newContext({baseURL,permissions:['geolocation'],geolocation:{latitude:24.469,longitude:39.611}});
  const b=await browser.newContext({baseURL,permissions:['geolocation'],geolocation:{latitude:24.4695,longitude:39.6118}});const p=await a.newPage(),q=await b.newPage();
  const form=page=>page.locator('#family-join-button');
  const diagnostics=[];
  p.on('pageerror',e=>diagnostics.push('Page: '+e.message));
  p.on('response',async r=>{if(r.url().includes('/rest/v1/omra_positions')){
    diagnostics.push(r.request().method()+' positions '+r.status());
    if(r.status()>=400){const detail=await r.json().catch(()=>({}));diagnostics.push(detail.code+' '+detail.message);}
  }});
  try{
    await p.goto('/compagnon-omra/#aujourdhui');await p.locator('#family-name').fill('Test A');await form(p).click();
    await expect(p.locator('#family-group')).toBeVisible();
    await p.bringToFront();
    await a.setGeolocation({latitude:24.4691,longitude:39.6112,accuracy:8});
    await expect(p.locator('#family-people a')).toBeVisible({timeout:20000});
    const invite=await p.evaluate(()=>location.origin+location.pathname+'#famille/'+JSON.parse(localStorage.getItem('omra-family-1')).room);
    await q.goto(invite);await q.locator('#family-name').fill('Test B');await q.locator('#family-join-only').click();
    await expect(q.locator('#family-people')).toContainText('Test A');
    await q.locator('#family-plan').fill('Visite de Quba');await q.locator('#family-submit').click();
    await expect(q.locator('#family-message')).toContainText('Programme partagé');
    await expect(p.locator('#family-sharing')).toContainText('Arrêter le partage');
    await expect(p.locator('#family-people a')).toBeVisible({timeout:20000});
    // An expired legacy deadline must not interrupt the continuing choice.
    await p.evaluate(()=>{const k='omra-family-1',s=JSON.parse(localStorage.getItem(k));s.until=Date.now()-9*3600000;localStorage.setItem(k,JSON.stringify(s));});
    await p.reload();await expect(p.locator('#family-proposals')).toContainText('Visite de Quba');
    await p.bringToFront();
    await expect(p.locator('#family-sharing')).toContainText('Arrêter le partage');
    await a.setGeolocation({latitude:24.4689,longitude:39.6111,accuracy:8});
    await expect(p.locator('#family-people a')).toBeVisible({timeout:20000});
    await q.reload();await expect(q.locator('#family-people a')).toBeVisible();
    await q.locator('#near-locate').click();
    const map=q.locator('#family-map');
    await expect(map.locator('.today-pin.map-me')).toHaveCount(1);
    await expect(map.locator('.today-pin.map-person[title="Test A"]')).toHaveCount(1);
    await expect(map.locator('.today-pin.map-place').first()).toBeVisible();
    await q.locator('#map-group').click();
    await p.locator('#near-locate').click();await expect(p.locator('#near-list')).toContainText('Mosquée du Prophète');
    await p.locator('#family-sharing').click();await expect(p.locator('#family-people a')).toHaveCount(0);
    await q.reload();await expect(q.locator('#family-people')).toContainText('Test A');await expect(q.locator('#family-people a')).toHaveCount(0);
    await expect(map.locator('.today-pin.map-person')).toHaveCount(0);
    await p.reload();await expect(p.locator('#family-sharing')).toContainText('Activer le partage continu');
    await q.locator('#language-toggle').click();await expect(q.locator('#bulletin-title')).toContainText('المدن الـ3');
  }catch(err){
    console.log('GPS diagnostics',diagnostics,await p.locator('#family-message').textContent(),await p.locator('#family-sharing').textContent(),await p.evaluate(()=>document.visibilityState));throw err;
  }finally{
    for(const page of [q,p]){if(await page.locator('#family-exit').isVisible().catch(()=>false)){
      page.once('dialog',d=>d.accept());await page.locator('#family-exit').click();await expect(form(page)).toBeVisible({timeout:10000});
    }}
    await Promise.all([a.close(),b.close()]);
  }
});


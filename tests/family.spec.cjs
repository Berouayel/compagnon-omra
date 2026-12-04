const {test,expect}=require('@playwright/test');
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
    const invite=await p.evaluate(()=>location.origin+location.pathname+'#famille/'+JSON.parse(localStorage.getItem('omra-family-1')).room);
    await q.goto(invite);await q.locator('#family-name').fill('Test B');await form(q).click();
    await expect(q.locator('#family-people')).toContainText('Test A');
    await q.locator('#family-plan').fill('Visite de Quba');await q.locator('#family-submit').click();
    await expect(q.locator('#family-message')).toContainText('Programme partagé');
    await p.reload();await expect(p.locator('#family-proposals')).toContainText('Visite de Quba');
    await p.bringToFront();
    await p.locator('#family-sharing').click();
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


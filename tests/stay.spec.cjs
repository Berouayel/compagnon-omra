const {test,expect}=require('@playwright/test');
const site='/compagnon-omra/';
test('les plans des deux hôtels et le sac personnel restent disponibles hors connexion',async({page,context})=>{
  await page.goto(site+'#hotel');
  const itinerary=page.locator('#travel-booking');
  await expect(itinerary).toContainText('AT 248');
  await expect(itinerary).toContainText('AT 253');
  await expect(itinerary.getByRole('link',{name:/Grand Millennium Al Haram/})).toHaveAttribute('href','#lieu/millenniumTaiba');
  await expect(page.locator('#hotel-info')).toContainText('أبي عبيدة بن الجراح');
  await expect(page.locator('#hotel-info')).toContainText('Qibla');
  await expect(page.locator('#hotel-streets svg path').first()).toBeAttached();
  await expect(page.locator('#offline-state')).toContainText('hors connexion',{timeout:25000});
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(itinerary).toContainText('Grand Millennium Al Haram');
  await expect(page.locator('#hotel-points')).toContainText('Othman Ibn Affan');
  await expect(page.locator('#hotel-streets svg path').first()).toBeAttached();
  await expect(page.locator('#hotel-points')).toContainText('bloc 211');
  await page.getByRole('button',{name:/Bab As-Salam/}).click();
  await expect(page.locator('#hotel-streets .leaflet-tooltip').filter({hasText:'Bab As-Salam'})).toBeVisible();
  await page.locator('#hotel-choice').selectOption('fairmont');
  await expect(page.locator('#hotel-points')).toContainText('Toilettes femmes 4');
  await expect(page.locator('#hotel-info')).toContainText('فيرمونت');
  expect(await page.locator('#hotel-streets svg path').count()).toBeGreaterThan(15);
  await page.locator('#bag-panel summary').click();
  await page.locator('#bag-items input').first().check();
  await page.reload();
  await page.locator('#bag-panel summary').click();
  await expect(page.locator('#bag-items input').first()).toBeChecked();
  await page.goto(site+'#omra');
  await page.locator('#ritual-mode').click();
  await expect(page.locator('#ritual-mode')).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('#ritual-meet')).toBeVisible();
});

test('les conditions des visites et les repères Alharamain sont lisibles sur mobile et hors connexion',async({page,context})=>{
  await page.setViewportSize({width:320,height:680});
  await page.goto(site+'#lieu/sira');
  const card=page.locator('#trip-entry-detail');
  const facts=card.locator('.visit-facts');
  await expect(facts).toBeVisible();
  await expect(facts.locator('dt')).toHaveText(['Horaires','Affluence','Public']);
  await expect(facts).toContainText('8 h–22 h 30');
  await expect(facts).toContainText('Piste indicative');
  await expect(card).toContainText('40 ou 70 SAR');
  await expect(card.getByRole('link',{name:'Réserver le musée de Médine'})).toHaveAttribute('href','https://tickets.asc.sa/?branch_slug=med');
  const details=card.locator('.visit-access-more');
  await expect(details).toHaveJSProperty('open',false);
  await details.locator('summary').click();
  await expect(details.getByRole('link',{name:'Horaires, langues et tarifs du musée'})).toBeVisible();
  await expect(page.locator('#offline-state')).toContainText('Guide prêt hors connexion',{timeout:25000});
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.goto(site+'#infos-haramain/mecque');
  await page.reload();
  await expect(page.locator('#haramain-mecque')).toHaveJSProperty('open',true);
  await expect(page.locator('#haramain-mecque-facts')).toContainText('Al-Mizan');
  await page.goto(site+'#infos-haramain/medine');
  await page.locator('#haramain-medine').getByRole('link',{name:'Fiche Rawdah'}).click();
  await expect(page).toHaveURL(/#lieu\/rawdah$/);
  await expect(facts).toContainText('Nusuk');
  await page.locator('#language-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('dir','rtl');
  await expect(facts.locator('dt')).toHaveText(['الأوقات','الازدحام','الزوار']);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('deux téléphones partagent un rendez-vous et confirment leur arrivée',async({browser,baseURL})=>{
  test.setTimeout(95000);
  const contexts=await Promise.all([browser.newContext({baseURL}),browser.newContext({baseURL})]);
  const [p,q]=await Promise.all(contexts.map(c=>c.newPage()));
  try{
    await p.goto(site+'#aujourdhui');
    await p.locator('#family-name').fill('Visiteur A');
    await p.locator('#family-join-only').click();
    await expect(p.locator('#family-group')).toBeVisible();
    const room=await p.evaluate(()=>JSON.parse(localStorage.getItem('omra-family-1')).room);
    await q.goto(site+'#famille/'+room);
    await q.locator('#family-name').fill('Visiteur B');
    await q.locator('#family-join-only').click();
    await expect(q.locator('#family-people')).toContainText('Visiteur A');
    await p.goto(site+'#rendezvous');
    await p.locator('#outing-add').click();
    await p.locator('#outing-label').fill('Retrouvons-nous devant notre hôtel');
    await p.locator('#outing-note').fill('Attendre près de la réception');
    await p.locator('#outing-route').selectOption('medinaBadrMakkah');
    await p.locator('#outing-save').click();
    await expect(p.locator('#outing-items h4')).toContainText('Retrouvons-nous');
    await q.goto(site+'#rendezvous');
    const card=q.locator('.outing-card').first();
    await expect(card).toContainText('Attendre près de la réception');
    await card.getByRole('button',{name:'Je suis arrivé'}).click();
    await expect(card).toContainText('1 / 2');
    await card.getByRole('button',{name:'QR du lieu'}).click();
    await expect(card.locator('canvas')).toBeVisible();
    const download=q.waitForEvent('download');
    await card.getByRole('button',{name:'Mon calendrier'}).click();
    expect((await download).suggestedFilename()).toMatch(/\.ics$/);
    await p.reload();
    await expect(p.locator('#outing-items')).toContainText('Visiteur B');
  }finally{
    for(const page of [q,p]){
      await page.bringToFront();
      await page.goto(site+'#aujourdhui').catch(()=>{});
      if(await page.locator('#family-exit').isVisible()){
        page.once('dialog',d=>d.accept());await page.locator('#family-exit').click();
        await expect(page.locator('#family-join-only')).toBeVisible({timeout:15000});
      }
    }
    await Promise.all(contexts.map(c=>c.close()));
  }
});

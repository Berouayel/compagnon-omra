const {test,expect}=require('@playwright/test');

test('Nusuk Connect : import validé, sortie, conflit, calendrier et langue',async({page,context})=>{
  await page.setViewportSize({width:375,height:812});
  await page.clock.setFixedTime(new Date('2026-12-23T12:00:00Z'));
  await page.goto('/compagnon-omra/#nusuk');
  await page.locator('#ns-catalog summary').click();
  await expect(page.locator('#ns-catalog-list .ns-service')).toHaveCount(22);
  await page.locator('#ns-search').fill('train');
  await expect(page.locator('#ns-catalog-list .ns-service')).toHaveCount(1);
  await page.locator('#ns-import summary').click();
  await page.locator('#ns-text').fill('29 Dec 2026\n06:00 PM\nAwaiting Confirmation');
  await page.locator('#ns-parse').click();
  await expect(page.locator('#ns-cand-date')).toHaveValue('2026-12-29T18:00');
  await expect(page.locator('#ns-cand-kind')).toHaveValue('');
  await page.locator('#ns-cand-kind').selectOption('raw');
  await page.locator('#ns-apply').click();
  await expect(page.locator('#ns-raw')).toHaveValue('2026-12-29T18:00');
  await page.locator('#ns-explore summary').click();
  await page.locator('#ns-place').selectOption('0');
  await page.locator('#ns-trip-at').fill('2026-12-29T17:30');
  await page.locator('#ns-trip-add').click();
  await expect(page.locator('.ns-program')).toContainText('conflit');
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#ns-cal').click()]);
  const content=require('node:fs').readFileSync(await download.path(),'utf8');
  expect(content).toContain('DTSTART:20261229T150000Z');
  expect(content).toContain('DTSTART:20261229T143000Z');
  await page.locator('#language-toggle').click();
  await expect(page.locator('#ns-catalog-list .ns-service')).toHaveCount(22);
  await expect(page.locator('html')).toHaveAttribute('lang','ar');
  await page.locator('#language-toggle').click();
  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion',{timeout:30000});
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('#ns-raw')).toHaveValue('2026-12-29T18:00');
});

test('OCR de capture fictive sans réseau',async({page,context,browserName})=>{
  test.skip(browserName!=='chromium','OCR hors connexion testé sur Chromium');
  test.setTimeout(90000);
  await page.goto('/compagnon-omra/#nusuk');
  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion',{timeout:30000});
  const image=await page.evaluate(()=>{
    const canvas=document.createElement('canvas');canvas.width=720;canvas.height=1000;
    const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,720,1000);
    ctx.fillStyle='black';ctx.font='64px sans-serif';ctx.fillText('29 Dec 2026',80,170);
    ctx.fillText('06:00 PM',140,280);ctx.font='40px sans-serif';ctx.fillText('Awaiting Confirmation',45,620);ctx.fillText('Rawdah',80,750);
    return canvas.toDataURL('image/png').split(',')[1];
  });
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.locator('#ns-import summary').click();
  await page.locator('#ns-image').setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:Buffer.from(image,'base64')});
  await expect(page.locator('#ns-cand-date')).toHaveValue('2026-12-29T18:00',{timeout:60000});
  await expect(page.locator('#ns-raw')).toHaveValue('');
});

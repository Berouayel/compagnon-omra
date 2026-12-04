const {test,expect}=require('@playwright/test');

test('le guide tient sur un petit écran, explique l’installation et reste accessible hors ligne',async({page,context,browserName})=>{
  await page.setViewportSize({width:320,height:650});
  // Chrome may provide its own prompt. Exercise the fallback for browsers without it.
  await page.addInitScript(()=>window.addEventListener('beforeinstallprompt',event=>event.stopImmediatePropagation(),true));
  await page.goto('/compagnon-omra/');
  const alert=page.locator('#alarm-send');
  const language=page.locator('#language-toggle');
  const dialog=page.locator('#install-dialog');
  const crowd=page.locator('#haram-crowd');
  await expect(crowd).toHaveAttribute('href','https://alharamain.gov.sa/public/?module=mataf_say_en');
  await expect(crowd).toHaveAttribute('target','_blank');
  for(const [alertLabel,installLabel,crowdLabel] of [
    ['Alerte','Installer','Affluence au Haram'],
    ['تنبيه','تثبيت','الازدحام في المسجد الحرام']
  ]){
    await expect(alert).toHaveText(alertLabel);
    await expect(crowd).toBeVisible();
    await expect(crowd).toContainText(crowdLabel);
    await expect(page.locator('#install')).toHaveText(installLabel);
    await page.locator('#install').click();
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('#install-help')).not.toBeEmpty();
    if(alertLabel==='Alerte'){
      await expect(dialog.locator('#install-help')).toContainText(browserName==='webkit'?'Safari':'Chrome');
    }
    await page.locator('#install-close').click();
    await expect(dialog).toBeHidden();
    await page.evaluate(()=>scrollTo(0,500));
    const layout=await page.evaluate(()=>{
      const alert=document.querySelector('#alarm-send').getBoundingClientRect();
      const bar=document.querySelector('.app-toolbar').getBoundingClientRect();
      return {
        scrolled:scrollY>0,
        sticky:bar.top===0&&alert.top>=0&&alert.bottom<innerHeight,
        aligned:alert.left===document.querySelector('.header-row').getBoundingClientRect().left,
        overflow:document.documentElement.scrollWidth>innerWidth
      };
    });
    expect(layout).toEqual({scrolled:true,sticky:true,aligned:true,overflow:false});
    await language.click();
  }

  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion',{timeout:20000});
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(alert).toHaveText('Alerte');
  await page.locator('#show-guide').click();
  await expect(page.locator('#guide-panel')).toBeVisible();
  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion');

  const manifest=await page.evaluate(async()=>{
    const link=document.querySelector('link[rel=manifest]');
    const response=await fetch(link.href);
    return response.json();
  });
  expect(manifest.display).toBe('standalone');
});

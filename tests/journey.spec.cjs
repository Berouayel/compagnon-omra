const {test,expect}=require('@playwright/test');
const AxeBuilder=require('@axe-core/playwright').default;

const site='/compagnon-omra/';

test('le calendrier mobile va du jour saoudien au même jour deux mois plus tard',async({page,context})=>{
  await page.clock.setFixedTime(new Date('2026-12-03T22:15:00Z'));
  await page.goto(site+'#horaires');
  const cal=page.locator('#salat-calendar');
  await expect(cal).toBeVisible();
  const month=cal.locator('select').nth(1);
  await expect(month.locator('option')).toHaveCount(3);
  await expect(cal.locator('tbody tr')).toHaveCount(28);
  await month.selectOption('2027-02');
  await expect(cal.locator('tbody tr')).toHaveCount(4);
  await cal.locator('select').first().selectOption('jed');
  await expect(month).toHaveValue('2027-02');
  await expect(cal.locator('caption')).toContainText('Djeddah');
  await expect(page.locator('#offline-state')).toContainText('Guide prêt hors connexion',{timeout:15000});
  await context.setOffline(true);
  await page.locator('#language-toggle').click();
  await expect(month).toHaveValue('2027-02');
  await expect(cal.locator('tbody td').first()).toHaveText(/^[0-9]{2}:[0-9]{2}$/);
  await month.selectOption('2027-01');
  await expect(cal.locator('tbody tr')).toHaveCount(31);
});

test('horaires, récit de Quba et source consultables en famille hors connexion',async({page,context})=>{
  await page.goto(site+'#aujourdhui');
  const today=page.locator('#salat-today');
  await today.locator('select').selectOption('mek');
  await expect(today.locator('.salat-grid dt')).toHaveCount(5);
  await expect(page.locator('#offline-state')).toContainText('Guide prêt hors connexion',{timeout:15000});
  await context.setOffline(true);
  await today.locator('a[href="#douas"]').click();
  await expect(page.locator('#salat-hours select')).toHaveValue('mek');
  await page.locator('#language-toggle').click();
  await expect(page.locator('#salat-hours .salat-grid dd').first()).toHaveText(/^[0-9]{2}:[0-9]{2}$/);
  const quba=page.locator('#salat-sites details').filter({has:page.getByText('مسجد قباء',{exact:true})});
  await quba.locator('summary').click();
  await expect(quba.locator('a[href="https://sunnah.com/bukhari:1194"]')).toBeVisible();
  await expect(quba.locator('a[href*="google.com/maps"]')).toBeVisible();
  await page.reload();
  await expect(page.locator('#salat-hours select')).toHaveValue('mek');
});

test('Mes parcours conserve les récits ouverts en arabe et les anciens liens de la Omra',async({page})=>{
  await page.goto(site+'#omra');
  await expect(page.locator('#steps')).toBeVisible();
  await page.getByRole('button',{name:'Mes parcours',exact:true}).click();
  await expect(page).toHaveURL(/#mes-parcours$/);
  await expect(page.locator('#story-list details')).toHaveCount(10);
  await page.locator('#story-thawr summary').click();
  await expect(page.locator('#story-thawr')).toContainText('trois nuits');
  await expect(page.locator('#story-thawr a[href="https://sunnah.com/bukhari:3905"]')).toBeVisible();
  await expect(page.locator('#story-thawr a[href="https://quran.com/9/40"]')).toBeVisible();
  await page.locator('#language-toggle').click();
  await expect(page.locator('#story-thawr summary')).toContainText('9');
  await expect(page.locator('#story-thawr blockquote')).toBeVisible();
  await expect(page.locator('#show-guide')).toHaveText('مساراتي');
  await page.locator('#rites-tab').click();
  await expect(page.locator('#steps')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#story-thawr blockquote')).toBeVisible();
});

test('le circuit, les repères, la recherche bilingue et les favoris',async({page})=>{
  await page.route('https://tile.openstreetmap.org/**',route=>route.abort());
  await page.goto(site+'#circuit');
  await expect(page.locator('#trip-list')).toContainText('Djeddah · la corniche et le départ');
  await expect(page.locator('.leaflet-marker-icon').first()).toBeVisible();
  await page.getByRole('button',{name:'Afficher le trajet direct sur la carte'}).click();
  await expect(page.getByRole('button',{name:'Afficher le trajet via Badr sur la carte'})).toBeVisible();
  await page.locator('.leaflet-marker-icon[title*="Badr"]').click();
  await expect(page.locator('.leaflet-popup')).toContainText('Dépose et début de marche');
  await page.locator('.leaflet-popup .place-prayers > summary').click();
  await expect(page.locator('.leaflet-popup .place-prayers')).toContainText('Salutation en visitant un cimetière');
  await page.locator('#show-explore').click();
  await page.locator('#trip-search').fill('غار حراء');
  await page.locator('#trip-results a').first().click();
  await expect(page).toHaveURL(/#lieu\/hiraCave$/);
  const card=page.locator('#trip-entry-detail');
  await expect(card).toContainText('Le départ balisé');
  await card.getByRole('button',{name:/Ajouter aux favoris/}).click();
  await page.reload();
  await expect(card.getByRole('button',{name:/Retirer des favoris/})).toBeVisible();
  await page.locator('#language-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('dir','rtl');
  await expect(card).toContainText('غار حراء');
  await expect(card.locator('.review-card')).toContainText('4.8/5');
});

test('les compteurs conservent leur valeur et demandent une confirmation',async({page})=>{
  await page.goto(site+'#omra');
  const steps=page.locator('#steps button');
  await steps.nth(2).click();
  await page.locator('#count-plus').click();
  await page.reload();
  await expect(page.locator('#count-value')).toHaveText('1 / 7');
  await steps.last().click();
  await expect(page.locator('#completion-status')).toBeVisible();
  page.once('dialog',dialog=>dialog.dismiss());
  await page.locator('#next').click();
  await expect(page.locator('#next')).toBeEnabled();
});

test('le guide et le plan de repérage restent accessibles hors connexion',async({page,context})=>{
  await page.goto(site);
  await expect(page.locator('#offline-state')).toContainText('Guide prêt hors connexion',{timeout:15000});
  await page.locator('#prepare-offline').click();
  await expect(page.locator('#offline-package-status')).toContainText('Guide complet');
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#today-title')).toBeVisible();
  await page.getByRole('button',{name:'Fairmont–Haram',exact:true}).click();
  await expect(page.locator('#offline-plan')).toContainText('Porte King Abdulaziz');
  await page.locator('#show-duas').click();
  await expect(page.locator('#duas-panel')).toBeVisible();
  await page.locator('#place-prayer-picker').selectOption('thawrCave');
  await expect(page.locator('#place-prayer-detail .arabic')).toContainText('لَا تَحْزَنْ');
  await expect(page.locator('#place-prayer-detail a[href="https://quran.com/9:40"]')).toBeVisible();
  await context.setOffline(false);
});

test('l’écran Aujourd’hui possède des commandes accessibles',async({page})=>{
  await page.goto(site);
  const result=await new AxeBuilder({page}).include('#today-panel')
    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('la météo affiche les deux villes, la fenêtre de prévision et le relevé local',async({page})=>{
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Riyadh'}).format(new Date());
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
  const dateAt=offset=>new Date(Date.parse(today+'T00:00:00Z')+offset*86400000).toISOString().slice(0,10);
  const dateList=Array.from({length:16},(_,index)=>dateAt(index));
  const forecast=[18,22,23].map((low,index)=>({utc_offset_seconds:10800,
    current:{time:today+'T'+clock,temperature_2m:[21,27,29][index],weather_code:[3,0,1][index]},daily:{
    time:dateList,temperature_2m_min:dateList.map(()=>low),temperature_2m_max:dateList.map(()=>low+8),
    precipitation_probability_max:dateList.map(()=>10),wind_speed_10m_max:dateList.map(()=>15),weather_code:dateList.map(()=>2)
  }}));
  await page.addInitScript(data=>{
    const nativeFetch=window.fetch;
    window.fetch=(input,options)=>{
      if (!String(input).startsWith('https://api.open-meteo.com/v1/forecast?')) return nativeFetch(input,options);
      if (sessionStorage.getItem('weather-fixture-unavailable')) return Promise.reject(new TypeError('Réseau indisponible'));
      return Promise.resolve(new Response(JSON.stringify(data),{headers:{'content-type':'application/json'}}));
    };
  },forecast);
  await page.goto(site);
  const makkah=page.locator('#weather-makkah-now');
  const medina=page.locator('#weather-medina-now');
  await expect(makkah).toContainText('27°');
  await expect(medina).toContainText('21°');
  await expect(page.locator('#weather-jeddah-now')).toContainText('29°');
  await expect(makkah).toContainText('Dégagé');
  await expect(medina).toContainText('Couvert');
  const first=await makkah.boundingBox();
  const second=await medina.boundingBox();
  expect(first.width).toBeCloseTo(second.width);
  expect(first.y).toBeCloseTo(second.y);
  expect(first.height).toBeGreaterThanOrEqual(44);
  expect(first.x+first.width).toBeLessThan(second.x);
  await page.locator('#trip-start').fill(dateAt(21));
  await makkah.click();
  await expect(page).toHaveURL(/#meteo$/);
  await expect(page.locator('#weather-grid h3')).toHaveText(['Médine','La Mecque','Djeddah']);
  await expect(page.locator('#weather-grid').locator('bdi').first()).toHaveText('18° / 26°');
  await expect(page.locator('#weather-trip-date')).toContainText('au-delà');
  await page.evaluate(()=>sessionStorage.setItem('weather-fixture-unavailable','1'));
  await page.locator('#weather-refresh').click();
  await expect(page.locator('#weather-status')).toContainText('Dernières prévisions enregistrées');
  await expect(medina).toContainText('Enregistré');
  await page.locator('#language-toggle').click();
  await expect(page.locator('#weather-grid h3')).toHaveText(['المدينة المنورة','مكة المكرمة','جدة']);
  await expect(page.locator('#weather-grid bdi').first()).toHaveText('18° / 26°');
  await expect(makkah).toContainText('مكة');
  await expect(makkah).toContainText('27°');
});


test('la version et le bouton de mise à jour restent accessibles sur mobile',async({page,context})=>{
  await page.goto(site+'#bons-plans');
  await expect(page.locator('#app-version')).toHaveText('V64');
  await expect(page.locator('#app-update')).toBeVisible();
  await expect(page.locator('#offline-state')).toContainText('Guide prêt hors connexion',{timeout:15000});
  await page.locator('#language-toggle').click();
  await expect(page.locator('#app-update')).toHaveText('تحديث التطبيق');
  await context.setOffline(true);
  await expect(page.locator('#app-update')).toBeDisabled();
  await expect(page.locator('#offline-network-warning')).toBeVisible();
  await page.reload();
  await expect(page.locator('#app-version')).toHaveText('V64');
});

test('la bibliothèque audio Hisn al-Muslim filtre les douas, mémorise les favoris et lit une piste locale',async({page,context})=>{
  await page.goto(site+'#bibliotheque-douas');
  await expect(page.locator('#hisn-library')).toBeVisible();
  await expect(page.locator('#hisn-count')).toContainText('267');
  await page.locator('#hisn-query').fill('Talbiya');
  const dua=page.locator('#hisn-list details').filter({hasText:'233'});
  await dua.locator('summary').click();
  await expect(dua.locator('.arabic').first()).toBeVisible();
  await dua.getByRole('button',{name:'Ajouter aux favoris'}).click();
  await page.locator('#hisn-query').fill('');
  await page.locator('#hisn-filter').selectOption('favorites');
  await expect(page.locator('#hisn-list details')).toHaveCount(1);
  const fav=page.locator('#hisn-list details').first();
  await fav.locator('summary').click();
  await page.evaluate(async()=>{
    const cache=await caches.open('rafik-hisn-audio-v0.0.3');
    const response=await fetch('./audio/talbiya.mp3');
    if(!response.ok)throw Error('test audio unavailable');
    await cache.put('https://audio.opendua.org/hisn/v0.0.3/OD-233.mp3',response);
  });
  await context.setOffline(true);
  await fav.getByRole('button',{name:'Écouter la récitation'}).click();
  await expect(fav.locator('audio').first()).toHaveAttribute('src',/^blob:/);
  await context.setOffline(false);
});

test('Android : téléchargement automatique Wi-Fi, reprise et décodage hors connexion des 249 audios',async({page,context},testInfo)=>{
  test.skip(!process.env.HISN_AUDIO_DIR||!testInfo.project.name.includes('Android'),'Archive de test requise, contrôle Android spécifique');
  test.setTimeout(180000);
  const path=require('node:path'),fs=require('node:fs');
  const original=process.env.HISN_AUDIO_DIR;
  await context.addInitScript(()=>{
    const c=new EventTarget();
    c.type=undefined;c.effectiveType='4g';c.saveData=false;
    Object.defineProperty(navigator,'connection',{configurable:true,get:()=>c});
    window.setHisnNetwork=(type,saveData=false)=>{c.type=type;c.saveData=saveData;c.dispatchEvent(new Event('change'));};
  });
  let requests=0;
  await context.route('https://audio.opendua.org/hisn/v0.0.3/*',async route=>{
    requests++;
    const name=new URL(route.request().url()).pathname.split('/').pop();
    if(!/^OD-\d{3}(?:-\d+)?\.mp3$/.test(name))return route.abort();
    return route.fulfill({path:path.join(original,name),contentType:'audio/mpeg',headers:{'Access-Control-Allow-Origin':'*'}});
  });
  await page.goto(site+'#bibliotheque-douas');
  await expect(page.locator('#hisn-download-all')).toBeEnabled();
  await expect(page.locator('#hisn-auto-help')).toContainText('ne permet pas de reconnaître');
  await page.waitForTimeout(300);
  expect(requests).toBe(0);
  await page.evaluate(()=>window.setHisnNetwork('wifi',true));
  await page.waitForTimeout(300);expect(requests).toBe(0);
  await page.evaluate(()=>window.setHisnNetwork('cellular'));
  await page.waitForTimeout(300);expect(requests).toBe(0);
  await page.evaluate(()=>window.setHisnNetwork('wifi'));
  await expect.poll(()=>requests).toBeGreaterThan(0);
  await page.evaluate(()=>window.setHisnNetwork('cellular'));
  await expect(page.locator('#hisn-cancel-download')).toBeHidden();
  const stopped=requests;
  await page.waitForTimeout(500);expect(requests).toBe(stopped);
  await page.evaluate(()=>window.setHisnNetwork('wifi'));
  await expect(page.locator('#hisn-download-status')).toContainText('249 / 249',{timeout:90000});
  await context.setOffline(true);
  await page.locator('#hisn-verify-audio').click();
  await expect(page.locator('#hisn-verify-status')).toContainText('Test hors connexion réussi',{timeout:90000});
  await expect(page.locator('#hisn-verify-status')).toContainText('249 décodés');
  await expect(page.locator('#hisn-verify-status')).toContainText('0 manquants');
  await context.setOffline(false);
});

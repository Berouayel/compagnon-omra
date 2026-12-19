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
  await expect(crowd).toHaveAttribute('href','#infos-haramain/affluence');
  for(const [alertLabel,installLabel,crowdLabel] of [
    ['Alerte','Installer','Affluence au Haram'],
    ['تنبيه','تثبيت','الازدحام في المسجد الحرام']
  ]){
    await expect(alert).toHaveText(alertLabel);
    await expect(crowd).toBeVisible();
    await expect(crowd).toContainText(crowdLabel);
    await expect(crowd).toHaveAttribute('href','#infos-haramain/affluence');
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
  await page.getByRole('link',{name:'Douas audio',exact:true}).click();
  const audioList=page.locator('#douas-audio-list');
  await expect(audioList).toBeVisible();
  const safa=audioList.locator('details').filter({hasText:'Invocation à Safa et à Marwa'});
  await safa.locator('summary').click();
  await safa.locator('select').selectOption('safa-marwa');
  await expect(safa.locator('audio')).toHaveAttribute('src','./audio/safa-marwa.mp3');
  await safa.getByRole('button',{name:'Vitesse lente'}).click();
  await safa.getByRole('button',{name:'Répéter le passage'}).click();
  expect(await safa.locator('audio').evaluate(a=>[a.playbackRate,a.loop])).toEqual([.75,true]);
  const audioRange=await page.evaluate(async()=>{
    const response=await fetch('./audio/safa-marwa.mp3',{headers:{Range:'bytes=0-63'}});
    return [response.status,response.headers.get('Content-Range'),(await response.arrayBuffer()).byteLength];
  });
  expect(audioRange[0]).toBe(206);
  expect(audioRange[1]).toMatch(/^bytes 0-63\/[1-9]\d+$/);
  expect(audioRange[2]).toBe(64);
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

test('les rubriques et le compteur restent accessibles sur un écran de 320 px',async({page})=>{
  await page.setViewportSize({width:320,height:650});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/compagnon-omra/');
  const language=page.locator('#language-toggle');
  const nav=page.locator('.panels');
  for(const direction of ['ltr','rtl']){
    await expect(page.locator('html')).toHaveAttribute('dir',direction);
    expect(await nav.locator('button').evaluateAll(buttons=>{
      const menu=buttons[0].parentElement.getBoundingClientRect();
      return buttons.length===8&&buttons.every(button=>{
        const target=button.getBoundingClientRect();
        return target.left>=menu.left&&target.right<=menu.right&&target.height>=44;
      });
    })).toBe(true);
    await language.click();
  }

  await page.locator('#show-guide').click();
  await page.locator('#rites-tab').click();
  await page.locator('#progress-tawaf').click();
  const counter=page.locator('#counter');
  const plus=counter.locator('#count-plus');
  await expect(counter).toBeVisible();
  expect(await counter.evaluate(element=>
    element.getBoundingClientRect().bottom<=document.querySelector('.haram-map').getBoundingClientRect().top
  )).toBe(true);
  await expect(counter.locator('#count-bar')).toHaveCSS('transition-duration','0s');
  for(let turn=0;turn<7;turn++) await plus.click();
  await expect(counter.locator('#count-value')).toHaveText('7 / 7');
  await expect(counter).toHaveClass(/is-complete/);
  await expect(plus).toBeDisabled();
  await counter.locator('#count-minus').click();
  await expect(counter.locator('#count-value')).toHaveText('6 / 7');
  await expect(counter).not.toHaveClass(/is-complete/);
});

test('les raccourcis, la qibla et la progression utilisent les données du guide',async({page,context})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(window,'DeviceOrientationEvent',{configurable:true,value:class {}});
    Object.defineProperty(window.screen,'orientation',{configurable:true,value:{angle:0}});
  });
  await page.goto('/compagnon-omra/');
  await expect(page.locator('.journey-shortcuts').locator('a,button')).toHaveCount(4);
  const progress=page.locator('#omra-progress');
  const openRites=async()=>{
    await page.locator('#show-guide').click();
    await expect(progress).toBeHidden();
    await page.locator('#rites-tab').click();
    await expect(progress).toBeVisible();
  };
  await expect(progress).toBeHidden();
  await openRites();
  await expect(page.locator('#progress-tawaf-count')).toHaveText('0 / 7');
  await page.locator('#progress-tawaf').click();
  await expect(page.locator('#stage-title')).toHaveText('Faire le tawaf');
  await page.locator('#count-plus').click();
  await expect(page.locator('#progress-tawaf-count')).toHaveText('1 / 7');
  await page.locator('#progress-sai').click();
  await expect(page.locator('#stage-title')).toHaveText('De Safa à Marwa');
  await page.locator('#count-plus').click();
  await expect(page.locator('#progress-sai-count')).toHaveText('1 / 7');
  await page.locator('#progress-checklist').click();
  await expect(page.locator('#bag-panel')).toHaveAttribute('open','');
  await page.locator('#bag-items input').first().check();
  await expect(page.locator('#bag-progress')).toContainText('1 / 4');
  await page.locator('#bag-phase').selectOption('1');
  await expect(page.locator('#bag-progress')).toContainText('0 / 4');
  await page.getByRole('link',{name:'Qibla',exact:true}).click();
  await expect(page.locator('#qibla-bearing')).toHaveText(/\d+° depuis le nord vrai/);
  const medina = await page.locator('#qibla-bearing').innerText();
  await page.locator('#qibla-compass').click();
  await expect(page.locator('#qibla-compass')).toHaveAttribute('aria-pressed','true');
  await page.evaluate(()=>window.dispatchEvent(Object.assign(new Event('deviceorientationabsolute'),{alpha:270,beta:0,gamma:0})));
  await expect(page.locator('#qibla-arrow')).toHaveAttribute('style','transform: rotate('+(parseInt(medina,10)-90)+'deg);');
  await page.locator('#qibla-compass').click();
  await page.locator('#qibla-place').selectOption('casa');
  await expect(page.locator('#qibla-bearing')).not.toHaveText(medina);
  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion',{timeout:20000});
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('#qibla-bearing')).toHaveText(medina);
  await openRites();
  await expect(page.locator('#progress-tawaf-count')).toHaveText('1 / 7');
  await expect(page.locator('#progress-sai-count')).toHaveText('1 / 7');
  await expect(page.locator('#progress-checklist-count')).toHaveText('1 / 15');
  await page.locator('#language-toggle').click();
  await expect(progress.locator('h3')).toHaveText('تقدّمي');
  await page.locator('#show-today').click();
  await expect(progress).toBeHidden();
  await expect(page.locator('#qibla-bearing')).toHaveText(/\d+° من الشمال الجغرافي/);
  await page.locator('#alarm-shortcut').click();
  await expect(page).toHaveURL(/#groupe$/);
});

test('le comptage GPS détecte les deux rites sans appui entre les deux',async({page})=>{
  await page.addInitScript(()=>{
    localStorage.setItem('compagnon-omra-v1',JSON.stringify({stage:2,tawaf:6,sai:6,done:false}));
    let update,failed,cleared=0,hidden=false;
    let clock=Date.now();
    Date.now=()=>clock;
    Object.defineProperty(document,'hidden',{configurable:true,get:()=>hidden});
    Object.defineProperties(navigator.geolocation,{
      watchPosition:{value:(success,error)=>{update=success;failed=error;return 1;}},
      clearWatch:{value:()=>{cleared++;}}
    });
    window.riteGPS={
      emit(latitude,longitude,seconds=5,accuracy=5){clock+=seconds*1000;update({coords:{latitude,longitude,accuracy},timestamp:clock});},
      deny(){failed({code:1});},
      hide(value){hidden=value;document.dispatchEvent(new Event('visibilitychange'));},
      clearCount:()=>cleared
    };
  });
  await page.goto('/compagnon-omra/#omra');
  const toggle=page.locator('#rite-auto-toggle');
  const status=page.locator('#rite-auto-status');
  await toggle.click();
  await page.evaluate(()=>window.riteGPS.deny());
  await expect(status).toContainText('Autorisez la localisation');
  await expect(toggle).toHaveAttribute('aria-pressed','false');

  await toggle.click();
  await page.evaluate(()=>window.riteGPS.hide(true));
  await expect(status).toContainText('en pause');
  await page.evaluate(()=>window.riteGPS.hide(false));
  await expect(status).toContainText('Recherche');
  await page.evaluate(()=>{
    const {kaaba,blackStone,safa,marwa}=window.riteTracking;
    const scale=111195, eastScale=scale*Math.cos(kaaba[0]*Math.PI/180);
    const start=Math.atan2((blackStone[0]-kaaba[0])*scale,(blackStone[1]-kaaba[1])*eastScale);
    for(let i=0;i<=33;i++){
      const angle=start-0.08+i*Math.PI/16;
      window.riteGPS.emit(kaaba[0]+35*Math.sin(angle)/scale,kaaba[1]+35*Math.cos(angle)/eastScale);
    }
    for(let i=0;i<=20;i++){
      const part=i/20;
      window.riteGPS.emit(safa[0]+(marwa[0]-safa[0])*part,safa[1]+(marwa[1]-safa[1])*part,10);
    }
    window.riteGPS.emit(...marwa);
  });
  await expect(page.locator('#progress-tawaf-count')).toHaveText('7 / 7');
  await expect(page.locator('#progress-sai-count')).toHaveText('7 / 7');
  await expect(status).toHaveText('Les deux compteurs indiquent 7 sur 7.');
  await expect(toggle).toBeDisabled();
  expect(await page.evaluate(()=>window.riteGPS.clearCount())).toBe(3);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('compagnon-omra-v1'))))
    .toEqual({stage:2,tawaf:7,sai:7,done:false});
  await page.locator('#language-toggle').click();
  await expect(status).toHaveText('يشير العدّادان إلى 7 من 7.');
});

test('la carte du Haram reste fixe et hors ligne pendant que le point GPS avance',async({page,context})=>{
  await page.addInitScript(()=>{
    let watches=0, cleared=0, update;
    Object.defineProperties(navigator.geolocation,{
      watchPosition:{value:success=>{update=success;return ++watches;}},
      clearWatch:{value:()=>{cleared++;}}
    });
    window.mapGPS={
      emit(latitude,longitude,accuracy=6){update({coords:{latitude,longitude,accuracy,heading:90,speed:1.2},timestamp:Date.now()});},
      counts:()=>[watches,cleared]
    };
  });
  await page.goto('/compagnon-omra/#omra');
  const map=page.locator('#haram-map');
  const person=page.locator('#haram-map-person');
  const gps=page.locator('#gps-toggle');
  const originalView=await map.getAttribute('viewBox');
  const haramOutline=page.locator('#haram-map-base .haram-map-area.haram');
  await expect(haramOutline).toHaveCount(1);
  await expect(page.locator('#haram-map-base .haram-map-area.clock')).toHaveCount(1);
  await expect(page.locator('#haram-map-base .haram-map-area.kaaba')).toHaveCount(1);
  await expect(person).toHaveAttribute('visibility','hidden');
  await gps.click();
  await page.evaluate(()=>window.mapGPS.emit(21.4180383,39.825302));
  await expect(person).toHaveAttribute('visibility','visible');
  await expect(page.locator('#haram-map-heading')).toHaveAttribute('transform','rotate(90)');
  await expect(page.locator('#gps-status')).toContainText('± 6 m');
  const hotelPosition=await person.getAttribute('transform');
  await page.locator('#progress-tawaf').click();
  await expect(map).toBeVisible();
  await page.evaluate(()=>window.mapGPS.emit(21.42250,39.82613));
  await expect(person).not.toHaveAttribute('transform',hotelPosition);
  await expect(map).toHaveAttribute('viewBox',originalView);
  await page.evaluate(()=>window.mapGPS.emit(21.4230,39.82620,150));
  await expect(person).toHaveAttribute('visibility','hidden');
  await expect(page.locator('#gps-status')).toContainText('trop imprécise');
  await page.evaluate(()=>window.mapGPS.emit(21.4300,39.82620));
  await expect(person).toHaveAttribute('visibility','hidden');
  await expect(page.locator('#gps-status')).toContainText('hors de la zone');

  const countToggle=page.locator('#rite-auto-toggle');
  await countToggle.click();
  await page.evaluate(()=>window.mapGPS.emit(21.42250,39.82617));
  await expect(person).toHaveAttribute('visibility','visible');
  expect(await page.evaluate(()=>window.mapGPS.counts())).toEqual([1,0]);
  await gps.click();
  await expect(person).toHaveAttribute('visibility','visible');
  await countToggle.click();
  await expect(person).toHaveAttribute('visibility','hidden');
  expect(await page.evaluate(()=>window.mapGPS.counts())).toEqual([1,1]);

  await expect(page.locator('#offline-state')).toHaveText('Guide prêt hors connexion',{timeout:20000});
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(haramOutline).toHaveCount(1);
  await expect(map).toHaveAttribute('viewBox',originalView);
  await page.locator('#language-toggle').click();
  await expect(page.locator('#haram-map-title')).toHaveText('خريطة ثابتة · فيرمونت والحرم');
});

test('un avis Alharamain est visible depuis les rites et ouvre la fiche officielle',async({page})=>{
  const now=new Date().toISOString();
  const notice={id:'a'.repeat(32),title:'Fermeture temporaire d’un accès au Haram',date:now.slice(0,10),
    url:'https://alharamain.gov.sa/public/?page=home_ar',expires:new Date(Date.now()+3600000).toISOString()};
  await page.route('**/functions/v1/haramain-updates',route=>route.fulfill({json:{
    checked:now,sources:{home:{ok:true,lastSuccess:now}},news:[],alerts:[notice],crowd:{},services:[]
  }}));
  await page.goto('/compagnon-omra/#omra');
  const banner=page.locator('#haramain-banner');
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(notice.title);
  await page.locator('#haramain-banner-open').click();
  await expect(page).toHaveURL(/#infos-haramain$/);
  await expect(page.locator('#haramain-notice-list a')).toHaveAttribute('href',notice.url);
  await page.locator('#haramain-banner-dismiss').click();
  await expect(banner).toBeHidden();
  await expect(page.locator('#haramain-crowd-list')).toContainText('Niveau indisponible');
});

test('le composant Google sélectionne les deux mosquées sans modifier la prévision Rafik',async({page})=>{
  await page.addInitScript(()=>{
    customElements.define('gmp-place-details',class extends HTMLElement{
      connectedCallback(){
        const request=this.querySelector('gmp-place-details-place-request');
        const curve=this.querySelector('gmp-place-popular-times');
        if(!request?.place||!curve)return;
        curve.rendered=true;
        curve.textContent='Widget simulé · '+request.place;
        queueMicrotask(()=>this.dispatchEvent(new Event('gmp-load')));
      }
    });
    window.google={maps:{importLibrary:async()=>({Place:{searchByText:async request=>({
      places:[{id:request.textQuery.startsWith('Masjid al-Haram')?'haram-test':'nabawi-test'}]
    })}})}};
  });
  await page.goto('/compagnon-omra/?google-maps-demo=1#infos-haramain/affluence');
  await page.locator('#google-crowd > summary').click();
  await page.locator('#google-crowd-demo-key').fill('test-only');
  await page.locator('#google-crowd-load').click();
  const chart=page.locator('#google-crowd-chart');
  await expect(chart).toHaveText('Widget simulé · haram-test');
  await page.locator('#google-crowd-city').selectOption('madinah');
  await expect(chart).toBeEmpty();
  await page.locator('#google-crowd-load').click();
  await expect(chart).toHaveText('Widget simulé · nabawi-test');
  await expect(page.locator('#haramain-timeline li')).toHaveCount(24);
});

test('le noir signale seulement une restriction officielle récente dans la zone sélectionnée',async({page})=>{
  const now=new Date('2026-12-26T19:30:00Z');
  await page.clock.setFixedTime(now);
  let observed=now.toISOString();
  const sample={rows:[{label:'As-Salam Gate',level:'closed'},{label:'Southern Side',level:'high'}]};
  await page.route('**/functions/v1/haramain-updates',route=>route.fulfill({json:{
    checked:now.toISOString(),sources:{salam:{ok:true,lastSuccess:observed}},
    news:[],alerts:[],services:[],crowd:{salam:{observed,...sample}}
  }}));
  await page.goto('/compagnon-omra/#infos-haramain');
  const timeline=page.locator('#haramain-timeline'), select=page.locator('#haramain-timeline-zone');
  const warning=page.locator('#haramain-timeline-warning');
  await expect(timeline.locator('li')).toHaveCount(24);
  await expect(timeline.locator('li').first().locator('time')).toHaveText('22:00');
  await expect(timeline.locator('li').nth(2)).toContainText('Demain');
  await expect(timeline.locator('li').filter({has:page.locator('time',{hasText:/^18:00$/})})).toHaveClass(/crowd-high/);
  await expect(page.locator('#haramain-quiet-times .haramain-quiet-card')).toHaveCount(2);
  await expect(page.locator('#haramain-crowd-list .crowd-closed')).toHaveText('À éviter');
  await expect(timeline.locator('.crowd-closed')).toHaveCount(0);
  await select.selectOption('salam');
  await expect(timeline.locator('.crowd-closed')).toHaveCount(1);
  await expect(warning).toContainText('Porte As-Salam');
  await expect(warning).toHaveCSS('background-color','rgb(17, 23, 21)');
  await expect(page.locator('#haramain-crowd-list .crowd-high')).toHaveText('Forte');
  await select.selectOption('madinah');
  await expect(timeline.locator('.crowd-unavailable')).toHaveCount(0);
  await expect(page.locator('#haramain-timeline-info')).toContainText('horaires de prière');
  await expect(warning).toBeHidden();
  observed=new Date(now.getTime()-2*3600000).toISOString();
  await page.reload();
  await expect(page.locator('#haramain-crowd-list .crowd-closed')).toHaveCount(0);
  await select.selectOption('salam');
  await expect(timeline.locator('.crowd-unavailable')).toHaveCount(24);
});

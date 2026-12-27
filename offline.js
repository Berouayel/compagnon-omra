function createOfflinePackage({byId,bilingual,numeral,refreshLive=()=>Promise.resolve()}) {
  const version='v63';
  const worker=navigator.serviceWorker;
  const button=byId('prepare-offline');
  let status='idle';
  let cached=0;
  let total=0;
  let inProgress=false;
  let controllerChanged=false;
  let registration, availableVersion, updating=false, userRefresh=false, lastUpdate=0, releaseNotice='idle';
  const updateButton=byId('app-update');

  const descriptions={
    idle:['Vérifiez le téléchargement avant de partir.','تحقّقوا من اكتمال التنزيل قبل الانطلاق.'],
    checking:['Vérification du guide téléchargé…','جارٍ التحقق من الدليل المحفوظ…'],
    preparing:['Téléchargement des éléments manquants…','جارٍ تنزيل الملفات الناقصة…'],
    incomplete:['Téléchargement incomplet. Rouvrez le guide avec Internet, puis réessayez.','التنزيل غير مكتمل. افتحوا الدليل مع الإنترنت وأعيدوا المحاولة.'],
    unavailable:['Le stockage du guide est indisponible dans ce navigateur.','حفظ الدليل غير متاح في هذا المتصفح.']
  };

  function render() {
    button.disabled=inProgress||status==='unavailable';
    if(updateButton){
      updateButton.disabled=updating||navigator.onLine===false;
      updateButton.textContent=bilingual(availableVersion&&availableVersion!==version?['Installer la mise à jour','تثبيت التحديث']:['Actualiser l’application','تحديث التطبيق']);
      byId('app-version').textContent=version.toUpperCase();
      const notices={
        idle:['',''],checking:['Recherche de mise à jour…','جارٍ البحث عن تحديث…'],
        ready:['Nouvelle version prête. Touchez le bouton pour l’ouvrir.','نسخة جديدة جاهزة. اضغط لفتحها.'],
        refreshed:['Actualisation demandée. Vérifiez les heures de mise à jour de la météo et du bulletin.','تم طلب التحديث. تحقق من أوقات تحديث الطقس والنشرة.'],
        error:['Vérification impossible. Réessayez avec Internet.','تعذر التحقق. أعد المحاولة مع الإنترنت.']
      };
      byId('app-update-status').textContent=bilingual(notices[releaseNotice]);
    }
    const ready=status==='ready';
    byId('offline-state').textContent=ready?bilingual(['Guide prêt hors connexion','الدليل جاهز دون اتصال']):'';
    const network=byId('offline-network-warning');
    if(network){
      network.hidden=navigator.onLine!==false;
      network.textContent=network.hidden?'':bilingual([
        'Hors connexion · Le guide téléchargé reste utilisable. Le partage GPS, les alertes familiales et les services en temps réel nécessitent Internet.',
        'دون اتصال · يبقى الدليل المحفوظ متاحًا. مشاركة الموقع والتنبيهات العائلية والخدمات الفورية تحتاج إلى الإنترنت.'
      ]);
    }
    const detail=byId('offline-package-status');
    detail.textContent=ready?
      numeral(cached)+' / '+numeral(total)+' · '+bilingual([
        'Guide complet sur cet appareil. Les fonds de carte, les photos distantes, le partage GPS et les alertes familiales nécessitent Internet.',
        'الدليل كامل على هذا الجهاز. تحتاج خلفيات الخرائط والصور الخارجية ومشاركة الموقع والتنبيهات العائلية إلى الإنترنت.'
      ]):bilingual(descriptions[status]);
  }

  function request(action,timeout=action==='prepare-guide'?90000:10000) {
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>{
        channel.port1.close();
        reject(Error('No offline status response'));
      },timeout);
      channel.port1.onmessage=({data})=>{
        clearTimeout(timer);
        channel.port1.close();
        if(action==='get-version'&&typeof data?.version==='string')resolve(data);
        else if (data?.version===version&&Number.isInteger(data.total)&&data.total>0) resolve(data);
        else reject(Error('Unexpected offline version'));
      };
      try {
        worker.controller.postMessage({action,version},[channel.port2]);
      } catch (error) {
        clearTimeout(timer);
        channel.port1.close();
        reject(error);
      }
    });
  }

  async function check(prepare=false) {
    if (inProgress||!worker?.controller) return;
    inProgress=true;
    status=prepare?'preparing':'checking';
    render();
    try {
      const response=await request(prepare?'prepare-guide':'check-guide');
      cached=response.cached;
      total=response.total;
      status=cached===total?'ready':'incomplete';
    } catch {
      status='incomplete';
    } finally {
      inProgress=false;
      render();
      if (controllerChanged) {
        controllerChanged=false;
        check();
      }
    }
  }

  async function inspectVersion(){
    if(!worker?.controller)return;
    try {
      const response=await request('get-version',2500);
      availableVersion=response.version;
      if(availableVersion!==version){
        releaseNotice='ready';
        if(userRefresh&&navigator.onLine!==false){location.reload();return;}
      }
    }catch{/* Older workers do not answer the version handshake. */}
    render();
  }
  async function update(force=false){
    if(navigator.onLine===false||updating)return;
    if(!force&&Date.now()-lastUpdate<60000)return;
    lastUpdate=Date.now();updating=true;
    if(force)releaseNotice='checking';
    render();
    try{
      if(force)await Promise.resolve(refreshLive()).catch(()=>{});
      if(registration)await registration.update();
      await inspectVersion();
      if(releaseNotice!=='ready'&&force)releaseNotice='refreshed';
    }catch{if(force)releaseNotice='error';}
    finally{updating=false;userRefresh=false;render();}
  }
  function start() {
    window.addEventListener('online',()=>{render();update();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
    window.addEventListener('pageshow',()=>update());
    window.setInterval(()=>{if(!document.hidden)update();},5*60000);
    updateButton?.addEventListener('click',()=>{
      if(availableVersion&&availableVersion!==version){location.reload();return;}
      userRefresh=true;update(true);
    });
    window.addEventListener('offline',render);
    render();
    if (!worker||!isSecureContext) {
      status='unavailable';
      render();
      return;
    }
    worker.addEventListener('controllerchange',()=>{
      inspectVersion();
      if (inProgress) controllerChanged=true;
      else check();
    });
    button.addEventListener('click',()=>{
      if (worker.controller) check(true);
      else {
        status='incomplete';
        render();
      }
    });
    worker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
      registration=reg;
      if (worker.controller&&!registration.installing&&!registration.waiting) check();
      update();
    }).catch(()=>{
      status='unavailable';
      render();
    });
  }

  return {render,start};
}

function createOfflinePackage({byId,bilingual,numeral}) {
  const version='v56';
  const worker=navigator.serviceWorker;
  const button=byId('prepare-offline');
  let status='idle';
  let cached=0;
  let total=0;
  let inProgress=false;
  let controllerChanged=false;

  const descriptions={
    idle:['Vérifiez le téléchargement avant de partir.','تحقّقوا من اكتمال التنزيل قبل الانطلاق.'],
    checking:['Vérification du guide téléchargé…','جارٍ التحقق من الدليل المحفوظ…'],
    preparing:['Téléchargement des éléments manquants…','جارٍ تنزيل الملفات الناقصة…'],
    incomplete:['Téléchargement incomplet. Rouvrez le guide avec Internet, puis réessayez.','التنزيل غير مكتمل. افتحوا الدليل مع الإنترنت وأعيدوا المحاولة.'],
    unavailable:['Le stockage du guide est indisponible dans ce navigateur.','حفظ الدليل غير متاح في هذا المتصفح.']
  };

  function render() {
    button.disabled=inProgress||status==='unavailable';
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

  function request(action) {
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>{
        channel.port1.close();
        reject(Error('No offline status response'));
      },10000);
      channel.port1.onmessage=({data})=>{
        clearTimeout(timer);
        channel.port1.close();
        if (data?.version===version&&Number.isInteger(data.total)&&data.total>0) resolve(data);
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

  function start() {
    window.addEventListener('online',render);
    window.addEventListener('offline',render);
    render();
    if (!worker||!isSecureContext) {
      status='unavailable';
      render();
      return;
    }
    worker.addEventListener('controllerchange',()=>{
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
    worker.register('./sw.js',{updateViaCache:'none'}).then(registration=>{
      if (worker.controller&&!registration.installing&&!registration.waiting) check();
    }).catch(()=>{
      status='unavailable';
      render();
    });
  }

  return {render,start};
}

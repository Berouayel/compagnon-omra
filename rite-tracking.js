(() => {
  'use strict';

  // Approximate map references. Kaaba centre: iDAI Gazetteer 1008211.
  // Black Stone: OpenStreetMap node 1199442721, southeast corner.
  const kaaba = [21.422498, 39.826176];
  const blackStone = [21.422500, 39.826260];
  const safa = [21.42183, 39.82749];
  const marwa = [21.42524, 39.82726];
  const metresPerDegree = 111195;
  const eastScale = metresPerDegree * Math.cos(kaaba[0] * Math.PI / 180);
  const maxGap = 28000;
  const fullTurn = 2 * Math.PI;

  function project(latitude, longitude, origin) {
    return {
      east: (longitude - origin[1]) * eastScale,
      north: (latitude - origin[0]) * metresPerDegree
    };
  }

  function signedAngle(angle) {
    return Math.atan2(Math.sin(angle), Math.cos(angle));
  }

  const stone = project(...blackStone, kaaba);
  const startAngle = Math.atan2(stone.north, stone.east);
  const corridor = project(...marwa, safa);
  const corridorLength = Math.hypot(corridor.east, corridor.north);

  function tawafPoint(latitude, longitude, accuracy) {
    const point = project(latitude, longitude, kaaba);
    const radius = Math.hypot(point.east, point.north);
    if (radius < 12 || radius > 155) return 'outside';
    if (accuracy > Math.min(13, radius * 0.36)) return 'weak';
    const angle = signedAngle(Math.atan2(point.north, point.east) - startAngle);
    return {...point, angle};
  }

  function saiPoint(latitude, longitude, accuracy, reverse) {
    const point = project(latitude, longitude, safa);
    const along = (point.east * corridor.east + point.north * corridor.north) / corridorLength;
    const across = (point.east * corridor.north - point.north * corridor.east) / corridorLength;
    if (along < -26 || along > corridorLength + 26 || Math.abs(across) > 30) return 'outside';
    if (accuracy > 20) return 'weak';
    return {...point, along: reverse ? corridorLength - along : along};
  }

  function tawafProgress(point, previous, start) {
    const startZone = Math.abs(point.angle) < 0.37;
    if (!start) {
      if (!startZone) return {status:'start'};
      return {status:'tracking', start:{time:point.time, angle:point.angle, advance:0, peak:0, fixes:1}};
    }

    const delta = signedAngle(point.angle - previous.angle);
    const advance = start.advance + delta;
    if (Math.abs(delta) > 0.85 || advance < start.peak - 0.8) return {status:'interrupted'};
    const peak = Math.max(start.peak, advance);
    const fixes = start.fixes + 1;

    // Closing the loop requires a complete signed rotation and an observed crossing
    // of the starting ray. Allow for the first accepted fix being just past that ray.
    const crossedRay = previous.angle < 0 && point.angle >= 0 && delta > 0;
    if (crossedRay && advance + start.angle >= fullTurn - 0.001 &&
        advance > fullTurn - 0.37 && fixes >= 13 && point.time - start.time >= 45000) {
      return {status:'counted', start:{time:point.time, angle:0, advance:point.angle, peak:point.angle, fixes:1}};
    }
    return {status:'tracking', start:{...start, advance, peak, fixes}};
  }

  function saiProgress(point, start) {
    const endZone = 20;
    if (!start) {
      if (point.along > endZone) return {status:'start'};
      return {status:'tracking', start:{time:point.time, peak:point.along, checkpoints:0, arrival:null}};
    }
    if (point.along < start.peak - 46) return {status:'interrupted'};
    const checkpointPositions = [0.2, 0.4, 0.6, 0.8];
    const checkpoint = checkpointPositions[start.checkpoints] * corridorLength;
    const checkpoints = Math.abs(point.along - checkpoint) <= 28 ? start.checkpoints + 1 : start.checkpoints;
    const inEnd = point.along >= corridorLength - endZone;
    if (inEnd && checkpoints === checkpointPositions.length && start.arrival !== null &&
        point.time - start.arrival >= 1500 && point.time - start.time >= 65000) {
      return {status:'counted'};
    }
    return {status:'tracking', start:{...start, checkpoints,
      peak:Math.max(point.along, start.peak), arrival:inEnd ? (start.arrival ?? point.time) : null}};
  }

  function createDetector() {
    let context, previous, start, lastSeen = -Infinity;

    function reset() {
      context = previous = start = undefined;
      lastSeen = -Infinity;
    }

    function accept({coords, timestamp}, rite, count) {
      const key = rite + count;
      if (key !== context) {
        reset();
        context = key;
      }
      if ((rite !== 'tawaf' && rite !== 'sai') || count >= 7) return 'complete';
      if (!Number.isFinite(timestamp) || timestamp <= lastSeen) return null;
      lastSeen = timestamp;
      const {latitude, longitude, accuracy} = coords ?? {};
      if (![latitude, longitude, accuracy].every(Number.isFinite) || accuracy <= 0) return 'weak';
      if (accuracy > 25) {
        if (previous && timestamp - previous.time > maxGap) previous = start = undefined;
        return 'weak';
      }

      const point = rite === 'tawaf' ? tawafPoint(latitude, longitude, accuracy)
        : saiPoint(latitude, longitude, accuracy, count % 2 === 1);
      if (typeof point === 'string') {
        if (point === 'outside' || previous && timestamp - previous.time > maxGap) previous = start = undefined;
        return point;
      }
      point.time = timestamp;
      if (previous) {
        const seconds = (timestamp - previous.time) / 1000;
        const displacement = Math.hypot(point.east - previous.east, point.north - previous.north);
        if (seconds * 1000 > maxGap || displacement > Math.min(68, 12 + 5 * seconds)) {
          previous = start = undefined;
          return 'interrupted';
        }
      }

      const result = rite === 'tawaf' ? tawafProgress(point, previous, start) : saiProgress(point, start);
      previous = point;
      start = result.start;
      return result.status;
    }

    // A confirmed finish is also the starting reference of the next consecutive
    // tour or return leg. Manual changes must call reset() instead.
    function next(rite, count) {
      context = rite + count;
      if (rite === 'sai' && previous) {
        previous.along = corridorLength - previous.along;
        start = {time:previous.time, peak:previous.along, checkpoints:0, arrival:null};
      }
    }

    return {accept, next, reset};
  }

  const api = {createDetector, kaaba, blackStone, safa, marwa};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.riteTracking = api;
})();

function initRiteTracking({el, t, getCount, onCount}) {
  const {createDetector} = window.riteTracking;
  const detectors = {tawaf:createDetector(), sai:createDetector()};
  const button = el('rite-auto-toggle');
  const status = el('rite-auto-status');
  const messages = {
    idle:['Activez le comptage avant de commencer le Tawaf ou le Sa’i.', 'فعّل العدّ قبل بدء الطواف أو السعي.'],
    locating:['Recherche d’une position GPS précise…', 'جارٍ البحث عن موقع دقيق…'],
    outside:['En attente à proximité de la Kaaba ou du couloir du Sa’i.', 'بانتظار الاقتراب من الكعبة أو المسعى.'],
    start:['Approchez-vous du repère de départ du Tawaf ou du Sa’i.', 'اقترب من نقطة انطلاق الطواف أو السعي.'],
    tawaf:['Tawaf · Tour suivi autour de la Kaaba.', 'الطواف · يجري تتبّع الشوط حول الكعبة.'],
    saiSafa:['Sa’i · Trajet de Safa vers Marwa suivi.', 'السعي · يجري تتبّع الشوط من الصفا إلى المروة.'],
    saiMarwa:['Sa’i · Trajet de Marwa vers Safa suivi.', 'السعي · يجري تتبّع الشوط من المروة إلى الصفا.'],
    tawafCounted:['Tour de Tawaf ajouté.', 'تم تسجيل شوط طواف.'],
    saiCounted:['Trajet de Sa’i ajouté.', 'تم تسجيل شوط سعي.'],
    weak:['Signal GPS faible. Vérifiez le compteur si le suivi ne reprend pas.', 'إشارة الموقع ضعيفة. راجع العدّاد إذا لم يُستأنف التتبّع.'],
    interrupted:['Signal interrompu. Reprise au prochain repère de départ détecté. Vous pouvez corriger le compteur.', 'انقطع التتبّع. يُستأنف عند نقطة الانطلاق التالية. يمكنك تصحيح العدّاد.'],
    denied:['Autorisez la localisation précise dans les réglages du téléphone ou utilisez les boutons + et −.', 'اسمح بتحديد الموقع الدقيق من إعدادات الهاتف أو استخدم زرّي + و−.'],
    unsupported:['Localisation indisponible sur cet appareil. Utilisez les boutons + et −.', 'تحديد الموقع غير متاح على هذا الجهاز. استخدم زرّي + و−.'],
    paused:['Suivi en pause. Revenez à « Suivre ma Omra » avec l’écran allumé.', 'التتبّع متوقف مؤقتًا. ارجع إلى «تابع عمرتي» والشاشة مضاءة.'],
    complete:['Les deux compteurs indiquent 7 sur 7.', 'يشير العدّادان إلى 7 من 7.']
  };
  const geo = navigator.geolocation;
  let enabled = false;
  let panelVisible = false;
  let watchId = null;
  let watchVersion = 0;
  let wakeLock = null;
  let signalTimer = null;
  let current = 'idle';
  let countedUntil = 0;

  function render() {
    el('rite-auto-title').textContent = t(['Comptage automatique · essai GPS', 'العدّ التلقائي · تجريبي']);
    el('rite-auto-help').textContent = t([
      'Gardez cette page ouverte et l’écran allumé. Les positions restent sur votre téléphone. Si le signal est insuffisant, corrigez les compteurs avec les boutons + et −.',
      'اترك هذه الصفحة مفتوحة والشاشة مضاءة. يبقى موقعك على هاتفك. إذا كانت الإشارة ضعيفة، صحّح العدّادين باستخدام زرّي + و−.'
    ]);
    button.textContent = enabled
      ? t(['Arrêter le comptage automatique', 'إيقاف العدّ التلقائي'])
      : t(['Activer le comptage automatique', 'تفعيل العدّ التلقائي']);
    button.setAttribute('aria-pressed', String(enabled));
    button.disabled = !enabled && getCount('tawaf') === 7 && getCount('sai') === 7;
    const message = t(messages[current]);
    if (status.textContent !== message) status.textContent = message;
  }

  function setStatus(key) {
    if (current === key) return;
    current = key;
    render();
  }

  function resetPartial() {
    for (const detector of Object.values(detectors)) detector.reset();
    countedUntil = 0;
  }

  function release() {
    watchVersion++;
    if (watchId !== null) geo.clearWatch(watchId);
    watchId = null;
    clearTimeout(signalTimer);
    signalTimer = null;
    wakeLock?.release().catch(() => {});
    wakeLock = null;
    resetPartial();
  }

  function stop(reason = 'idle') {
    enabled = false;
    release();
    current = reason;
    render();
  }

  async function keepScreenOn(version) {
    try {
      const lock = await navigator.wakeLock?.request('screen');
      if (!lock) return;
      if (version === watchVersion) wakeLock = lock;
      else await lock.release();
    } catch {
      // The message still asks the user to keep the screen on.
    }
  }

  function monitorSignal() {
    clearTimeout(signalTimer);
    signalTimer = setTimeout(() => {
      resetPartial();
      setStatus('interrupted');
    }, 30000);
  }

  function handlePosition(position) {
    if (document.hidden || !panelVisible) return;
    // The fix should have been obtained while the tracking page was visible.
    const age = Date.now() - position.timestamp;
    if (!Number.isFinite(age) || age > 12000 || age < -3000) return;
    monitorSignal();
    const results = {};
    for (const [rite, detector] of Object.entries(detectors)) {
      const count = getCount(rite);
      if (count === 7) continue;
      results[rite] = detector.accept(position, rite, count);
      if (results[rite] !== 'counted') continue;
      onCount(rite, count + 1);
      if (getCount('tawaf') === 7 && getCount('sai') === 7) {
        stop('complete');
        return;
      }
      detector.next(rite, count + 1);
      countedUntil = Date.now() + 4500;
      setStatus(rite === 'tawaf' ? 'tawafCounted' : 'saiCounted');
      return;
    }

    if (Date.now() < countedUntil) return;
    if (results.sai === 'tracking') setStatus(getCount('sai') % 2 === 0 ? 'saiSafa' : 'saiMarwa');
    else if (results.tawaf === 'tracking') setStatus('tawaf');
    else {
      const values = Object.values(results);
      const statusKey = ['interrupted', 'start', 'weak', 'outside'].find(key => values.includes(key));
      if (statusKey) setStatus(statusKey);
    }
  }

  function reconcile() {
    if (!enabled) return;
    if (getCount('tawaf') === 7 && getCount('sai') === 7) {
      stop('complete');
      return;
    }
    if (!panelVisible || document.hidden) {
      release();
      setStatus('paused');
      return;
    }
    if (watchId !== null) return;
    const version = ++watchVersion;
    setStatus('locating');
    try {
      watchId = geo.watchPosition(position => {
        if (version === watchVersion) handlePosition(position);
      }, error => {
        if (version !== watchVersion) return;
        if (error.code === 1) stop('denied');
        else {
          resetPartial();
          setStatus('interrupted');
        }
      }, {enableHighAccuracy:true, maximumAge:0, timeout:20000});
      keepScreenOn(version);
      monitorSignal();
    } catch {
      stop('unsupported');
    }
  }

  button.addEventListener('click', () => {
    if (enabled) stop();
    else if (!geo?.watchPosition) setStatus('unsupported');
    else {
      enabled = true;
      reconcile();
    }
  });
  document.addEventListener('visibilitychange', reconcile);
  window.addEventListener('pagehide', () => {
    if (enabled) {
      release();
      setStatus('paused');
    }
  });
  window.addEventListener('pageshow', reconcile);

  return {
    render, stop,
    setVisible(visible) {
      panelVisible = visible;
      reconcile();
    },
    resetAfterManualChange() {
      resetPartial();
      if (enabled && !document.hidden && panelVisible) {
        setStatus('locating');
        reconcile();
      } else {
        setStatus('idle');
      }
    }
  };
}

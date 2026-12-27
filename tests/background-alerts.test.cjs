const test=require('node:test'),assert=require('node:assert/strict');
const now=Date.parse('2026-12-27T16:00:00Z');
const warning={city:'makkah',kind:'warning',source:'NCM',feed:'cap',url:'https://www.ncm.gov.sa/ar/early-warning',cap:'ABC',title:'Avis officiel',start:'2026-12-27T16:00:00Z',end:'2026-12-28T02:00:00Z',observed:'2026-12-27T15:59:00Z'};
const fixture=items=>({checked:'2026-12-27T15:59:00Z',sources:[{id:'cap',ok:true}],items});
test('NCM only, fresh official warnings including route and stable notification id',async()=>{
  const {bulletinNotices}=await import('../supabase/functions/haramain-updates/bulletin-alerts.mjs');
  const rows=await bulletinNotices(fixture([warning,warning,{...warning,city:'medinaMakkah'},{...warning,kind:'weather'},{...warning,url:'https://fake.example/'},{...warning,end:'2026-12-27T15:00:00Z'},{...warning,observed:'2026-12-26T10:00:00Z'},{...warning,city:'other'},{...warning,feed:'warnings-web'}]),now);
  assert.equal(rows.length,2);assert.equal(rows[0].category,'weather');assert.match(rows[0].id,/^[a-f0-9]{32}$/);assert.match(rows[1].title,/Médine/);
  assert.equal((await bulletinNotices(fixture([warning]),now))[0].id,rows[0].id);
  assert.deepEqual(await bulletinNotices({...fixture([warning]),checked:'2026-12-26T10:00:00Z'},now),[]);
  assert.deepEqual(await bulletinNotices({...fixture([warning]),sources:[{id:'cap',ok:false}]},now),[]);
});

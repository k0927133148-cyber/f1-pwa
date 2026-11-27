const API = 'https://api.jolpi.ca/ergast/f1';
const TRACK_KEY = 'f1_tracked_v2'; // 存車手代碼，如 ["NOR","VER"]
const CACHE = { schedule:'f1_cache_schedule_2026', drivers:'f1_cache_driver_standings', teams:'f1_cache_constructor_standings' };
let tracked = new Set(JSON.parse(localStorage.getItem(TRACK_KEY) || '[]'));
const saveTracked = () => localStorage.setItem(TRACK_KEY, JSON.stringify([...tracked]));
const fmtTW = new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'numeric',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false});
const fmtTimeTW = new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
function sessionTW(s){ // Jolpica 的 date+time 是 UTC
if(!s || !s.date) return '未確認';
if(!s.time) return s.date + '（時間未確認）';
return fmtTW.format(new Date(s.date + 'T' + s.time));
}
function setStatus(mode, savedAt){
const el = document.getElementById('cacheStatus');
if(mode==='live'){ el.className='badge live'; el.textContent='已更新：' + fmtTimeTW.format(new Date(savedAt)) + '（台北）'; }
else if(mode==='cache'){ el.className='badge stale'; el.textContent='離線顯示快取，上次更新：' + (savedAt ? fmtTimeTW.format(new Date(savedAt)) + '（台北）' : '無'); }
else { el.className='badge stale'; el.textContent='抓不到資料且無快取'; }
}
// 先抓 API，成功存快取；失敗讀快取。回傳 {data, fromCache, savedAt}
async function fetchWithCache(cacheKey, url){
try{
const r = await fetch(url); if(!r.ok) throw new Error(r.status);
const data = await r.json();
const savedAt = new Date().toISOString();
localStorage.setItem(cacheKey, JSON.stringify({savedAt, data}));
return {data, fromCache:false, savedAt};
}catch(e){
const raw = localStorage.getItem(cacheKey);
if(raw){ const c = JSON.parse(raw); return {data:c.data, fromCache:true, savedAt:c.savedAt}; }
return {data:null, fromCache:true, savedAt:null};
}
}
document.querySelectorAll('#tabbar button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.page,#tabbar button').forEach(x=>x.classList.remove('active'));
b.classList.add('active'); document.getElementById('page-'+b.dataset.page).classList.add('active');
});
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
let standingsByCode = {}; // code -> {position, points, wins}
function renderDrivers(){
const wrap = document.getElementById('driverList'); let html='';
for(const team of TEAMS_2026){
html += `<h3 class="team-title">${team}</h3>`;
for(const d of DRIVERS_2026.filter(x=>x.team===team)){
const s = standingsByCode[d.code];
html += `<div class="card"><label><input type="checkbox" data-code="${d.code}" ${tracked.has(d.code)?'checked':''}> ★</label>
<b>#${d.no} ${d.zh}</b> <span class="en">${d.en}</span>
<span class="pts">${s ? `第 ${s.position} 名・${s.points} 分` : '積分 —'}</span></div>`;
}
}
wrap.innerHTML = html;
wrap.querySelectorAll('input').forEach(c=>c.onchange=()=>{ c.checked?tracked.add(c.dataset.code):tracked.delete(c.dataset.code); saveTracked(); renderMine(); });
renderMine();
}
function renderMine(){
const mine = DRIVERS_2026.filter(d=>tracked.has(d.code));
document.getElementById('myDrivers').innerHTML = mine.length
? mine.map(d=>{ const s=standingsByCode[d.code]; return `<div class="card"><b>#${d.no} ${d.zh}</b>（${d.team}）${s?` — ${s.points} 分，第 ${s.position} 名`:''}</div>`; }).join('')
: '<p class="hint">去「車手」頁勾選你想追的人</p>';
}
async function load(){
renderDrivers(); // 先用靜態名單畫面，不等 API
const [sched, drv, con] = await Promise.all([
fetchWithCache(CACHE.schedule, `${API}/2026.json?limit=100`),
fetchWithCache(CACHE.drivers, `${API}/current/driverStandings.json`),
fetchWithCache(CACHE.teams, `${API}/current/constructorStandings.json`)
]);
const anyLive = [sched,drv,con].some(x=>x.data && !x.fromCache);
const latest = [sched,drv,con].map(x=>x.savedAt).filter(Boolean).sort().pop();
setStatus(anyLive ? 'live' : (latest ? 'cache' : 'none'), latest);
document.getElementById('scheduleMeta').textContent =
sched.fromCache ? `顯示快取賽程，上次更新：${latest?fmtTimeTW.format(new Date(latest)):''}（台北）` : '賽程來源：Jolpica，已轉台北時間';
if(sched.data){
const races = sched.data.MRData.RaceTable.Races || [];
document.getElementById('schedule').innerHTML = races.map(r=>`<div class="card"><b>${r.round}. ${r.raceName}</b>・${r.Circuit.circuitName}
<br>排位：${sessionTW(r.Qualifying)}${r.Sprint?`<br>衝刺：${sessionTW(r.Sprint)}`:''}<br>正賽：${sessionTW(r)}</div>`).join('');
const next = races.find(r=>r.time && new Date(r.date+'T'+r.time) > new Date());
document.getElementById('nextRace').innerHTML = next
? `<div class="card"><b>${next.raceName}</b><br>正賽 ${sessionTW(next)}（台北）</div>`
: '<p class="hint">本季賽程已結束或下一站時間未確認</p>';
} else {
document.getElementById('schedule').innerHTML = '<p class="hint">目前抓不到賽程，也沒有快取（未確認）</p>';
}
if(drv.data){
const list = drv.data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
standingsByCode = {};
list.forEach(x=>{ if(x.Driver.code) standingsByCode[x.Driver.code] = {position:x.position, points:x.points, wins:x.wins}; });
renderDrivers();
}
if(con.data){
const list = con.data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || [];
document.getElementById('constructorStandings').innerHTML =
list.map(x=>`<div class="card">${x.position}. ${x.Constructor.name}<span class="pts">${x.points} 分</span></div>`).join('') || '<p class="hint">尚無車隊積分</p>';
} else {
document.getElementById('constructorStandings').innerHTML = '<p class="hint">目前抓不到車隊積分，也沒有快取</p>';
}
}
load();

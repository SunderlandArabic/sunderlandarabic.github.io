
const data = window.SITE_DATA || {};

const SITE_URL = 'https://sunderlandarabic.github.io/';

// حماية النصوص
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

// تنسيق التاريخ بتوقيت مكة
function formatMatchDate(value) {
  if (!value) return '';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('ar-SA', {
    timeZone: 'Asia/Riyadh',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: 'numeric',
    minute: '2-digit'
  }).format(date);
}

// حالة المباراة
function matchStatus(status) {
  const statuses = {
    SCHEDULED: 'لم تبدأ',
    TIMED: 'لم تبدأ',
    IN_PLAY: 'مباشرة',
    LIVE: 'مباشرة',
    PAUSED: 'استراحة',
    FINISHED: 'انتهت',
    POSTPONED: 'مؤجلة',
    CANCELLED: 'ألغيت',
    CANCELED: 'ألغيت',
    SUSPENDED: 'متوقفة'
  };

  return statuses[status] || status || '';
}

// تصاميم مشاركة مطورة
window.__fixtureGraphics=window.__fixtureGraphics||{};
function saveGraphic(canvas,name){if(!canvas||!canvas.toBlob){alert('تعذر تجهيز الصورة');return;}canvas.toBlob(function(blob){if(!blob){alert('تعذر إنشاء الصورة');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);},'image/png');}
async function graphicCanvas(h=1350){const c=document.createElement('canvas');c.width=1200;c.height=h;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,1200,h);g.addColorStop(0,'#050609');g.addColorStop(.48,'#111319');g.addColorStop(1,'#07080b');x.fillStyle=g;x.fillRect(0,0,1200,h);const mark=await gImg('https://sunderlandarabic.github.io/assets/sunderland-ar-logo.png');if(mark){x.save();x.globalAlpha=.075;x.drawImage(mark,390,h*.27,420,420);x.restore();}const glow=x.createRadialGradient(950,h*.18,10,950,h*.18,680);glow.addColorStop(0,'rgba(200,16,46,.38)');glow.addColorStop(1,'rgba(200,16,46,0)');x.fillStyle=glow;x.fillRect(0,0,1200,h);x.save();x.globalAlpha=.16;x.fillStyle='#c8102e';x.beginPath();x.moveTo(820,0);x.lineTo(1200,0);x.lineTo(1200,h);x.lineTo(1030,h);x.closePath();x.fill();x.globalAlpha=.08;x.strokeStyle='#fff';x.lineWidth=2;for(let y=100;y<h;y+=42){x.beginPath();x.moveTo(0,y);x.lineTo(1200,y-180);x.stroke();}x.restore();x.fillStyle='#c8102e';x.fillRect(0,0,1200,12);x.fillStyle='rgba(200,16,46,.9)';x.fillRect(75,h-132,1050,2);x.fillStyle='rgba(255,255,255,.035)';x.beginPath();x.roundRect(48,42,1104,h-84,22);x.fill();x.strokeStyle='rgba(255,255,255,.10)';x.lineWidth=2;x.stroke();return {canvas:c,ctx:x};}
function gText(x,t,px,py,size,color,weight){x.save();x.direction='rtl';x.textAlign='center';x.fillStyle=color||'#fff';x.font=(weight||700)+' '+size+'px Arial,sans-serif';x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=10;x.fillText(String(t||''),px,py);x.restore();}
function gBrand(x,h){const brandY=h-92,handleY=h-38;gText(x,'سندرلاند بالعربي',600,brandY,34,'#fff',900);x.save();x.strokeStyle='#c8102e';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(265,brandY-10);x.lineTo(405,brandY-10);x.moveTo(795,brandY-10);x.lineTo(935,brandY-10);x.stroke();x.restore();x.save();x.direction='ltr';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='700 43px Arial,sans-serif';x.fillText('X',475,handleY-3);x.fillStyle='#c8102e';x.fillRect(520,handleY-25,3,44);x.fillStyle='#fff';x.font='700 27px Arial,sans-serif';x.fillText('@sunderlland_ar',675,handleY-3);x.restore();}function gHandleTopLeft(x){x.save();x.direction='ltr';x.textAlign='left';x.textBaseline='middle';x.fillStyle='#fff';x.font='700 25px Arial,sans-serif';x.fillText('X',92,125);x.fillStyle='#c8102e';x.fillRect(126,104,3,42);x.fillStyle='#fff';x.font='700 20px Arial,sans-serif';x.fillText('@sunderlland_ar',145,125);x.fillStyle='#c8102e';x.fillRect(92,151,220,4);x.restore();}function gLogoFooter(x,h,logo){if(!logo)return;x.save();x.globalAlpha=.96;x.drawImage(logo,550,h-115,100,100);x.restore();}
function gImg(url){return new Promise(resolve=>{if(!url){resolve(null);return;}let parsed;try{parsed=new URL(url);}catch(error){resolve(null);return;}const proxy='https://images.weserv.nl/?url='+encodeURIComponent(parsed.host+parsed.pathname+parsed.search);const load=(src,fallback)=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>resolve(im);im.onerror=()=>{if(fallback)load(proxy,false);else resolve(null);};im.src=src;};load(url,true);});}
async function downloadMatchGraphic(m,kind){if(!m){alert('بيانات المباراة غير متاحة');return;}const result=kind==='result',{canvas,ctx}=await graphicCanvas();const a=await gImg(m.homeCrest),b=await gImg(m.awayCrest);gText(ctx,result?'FULL TIME':'NEXT MATCH',600,135,30,'#efb8c2',900);gText(ctx,result?'انتهت المباراة':'المباراة القادمة',600,220,68,'#fff',900);gText(ctx,m.competition||'SUNDERLAND AFC',600,275,25,'#f06b82',700);ctx.save();ctx.globalAlpha=.15;ctx.fillStyle='#fff';ctx.font='900 250px Arial';ctx.textAlign='center';ctx.fillText('SAFC',600,650);ctx.restore();[[a,875,m.home],[b,325,m.away]].forEach(v=>{ctx.save();ctx.beginPath();ctx.arc(v[1],565,120,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=3;ctx.stroke();if(v[0]){ctx.beginPath();ctx.arc(v[1],565,105,0,Math.PI*2);ctx.clip();ctx.drawImage(v[0],v[1]-105,460,210,210);}else{gText(ctx,String(v[2]||'?').slice(0,1),v[1],585,54,'#fff',900);}ctx.restore();gText(ctx,v[2],v[1],730,30,'#fff',800);});const scored=Number.isFinite(m.homeScore)&&Number.isFinite(m.awayScore);ctx.save();ctx.direction='ltr';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 96px Arial';ctx.shadowColor='#c8102e';ctx.shadowBlur=25;ctx.fillText(result&&scored?m.homeScore+' - '+m.awayScore:'VS',600,615);ctx.restore();ctx.fillStyle='#c8102e';ctx.fillRect(400,800,400,7);gText(ctx,formatMatchDate(m.date)||'',600,880,30,'#fff',700);gText(ctx,result?'النتيجة النهائية':'موعدنا في الملعب',600,950,24,'#f06b82',700);if(m.venue)gText(ctx,m.venue,600,1010,21,'#ddd',500);gBrand(ctx,1350);saveGraphic(canvas,'sunderland-'+(result?'full-time':'upcoming')+'.png');}
async function downloadStandingsGraphic(bodyId,competition){
  const body=document.getElementById(bodyId);
  const rows=body?Array.from(body.querySelectorAll('tr')).filter(r=>!r.hidden&&r.querySelectorAll('td').length>=8):[];
  if(!rows.length){alert('الترتيب غير متاح');return;}

  // بطاقة طولية واضحة ومقروءة، مستوحاة من جداول ترتيب البريميرليغ المنشورة.
  const {canvas,ctx}=await graphicCanvas(1600);
  const brandLogo=await gImg('https://sunderlandarabic.github.io/assets/sunderland-ar-logo.png');
  gHandleTopLeft(ctx); // مكان المنشن كما هو
  gText(ctx,'LEAGUE TABLE',600,178,27,'#f1a9b5',900);
  gText(ctx,competition,600,244,57,'#fff',900);
  gText(ctx,'جدول الترتيب',600,286,25,'#e75a73',800);

  const data=await Promise.all(rows.slice(0,20).map(async r=>{
    const d=[...r.querySelectorAll('td')],im=d[1]?.querySelector('img');
    return {
      p:d[0]?.innerText.trim(),n:d[1]?.querySelector('span')?.innerText.trim()||d[1]?.innerText.trim(),
      logo:await gImg(im?.src),pl:d[2]?.innerText.trim(),w:d[3]?.innerText.trim(),
      dr:d[4]?.innerText.trim(),l:d[5]?.innerText.trim(),gd:d[6]?.innerText.trim(),
      pts:d[7]?.innerText.trim(),sun:r.classList.contains('sunderland-row')
    };
  }));

  const left=55,width=1090,top=330,headH=54,rowH=Math.min(55,1050/Math.max(data.length,1));
  const col={pos:1090,club:820,played:660,won:565,draw:470,lost:375,gd:270,pts:150};
  ctx.save();
  ctx.shadowColor='rgba(0,0,0,.38)';ctx.shadowBlur=20;
  ctx.fillStyle='#a90d27';ctx.beginPath();ctx.roundRect(left,top,width,headH,10);ctx.fill();ctx.restore();

  const headers=[['#',col.pos],['النادي',col.club],['لعب',col.played],['ف',col.won],['ت',col.draw],['خ',col.lost],['+/−',col.gd],['نقاط',col.pts]];
  headers.forEach(([label,x])=>gText(ctx,label,x,top+36,19,'#fff',900));

  data.forEach((r,i)=>{
    const y=top+headH+i*rowH;
    ctx.fillStyle=r.sun?'rgba(200,16,46,.48)':(i%2?'rgba(255,255,255,.075)':'rgba(255,255,255,.035)');
    ctx.beginPath();ctx.roundRect(left,y+3,width,rowH-5,7);ctx.fill();
    ctx.fillStyle=r.sun?'#f02748':'rgba(255,255,255,.12)';
    ctx.fillRect(left+width-5,y+3,5,rowH-5);

    gText(ctx,r.p,col.pos,y+rowH*.68,21,r.sun?'#fff':'#e7e7e7',800);

    // الشعار على يمين اسم النادي، بجودة عرض أعلى ومساحة أكبر.
    if(r.logo){
      const size=40,logoX=col.club+132;
      ctx.save();ctx.shadowColor='rgba(255,255,255,.18)';ctx.shadowBlur=5;
      ctx.drawImage(r.logo,logoX-size/2,y+(rowH-size)/2,size,size);ctx.restore();
    }
    ctx.save();ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='alphabetic';
    ctx.fillStyle='#fff';ctx.font=(r.sun?'900 ':'650 ')+'20px Arial,sans-serif';
    ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=5;
    ctx.fillText(String(r.n||''),col.club,y+rowH*.68,220);ctx.restore();

    [[r.pl,col.played],[r.w,col.won],[r.dr,col.draw],[r.l,col.lost],[r.gd,col.gd],[r.pts,col.pts]].forEach(([v,x],j)=>{
      gText(ctx,v,x,y+rowH*.68,j===5?22:19,j===5?'#fff':'#dedede',j===5?900:650);
    });
  });

  // الشعار في موضعه الحالي أسفل التصميم، والمنشن بقي أعلى اليسار.
  gLogoFooter(ctx,1600,brandLogo);
  saveGraphic(canvas,'sunderland-'+bodyId+'.png');
}
function downloadFixtureGraphic(id,index,kind){downloadMatchGraphic(window.__fixtureGraphics[id+'-'+index],kind||'upcoming');}// شعار النادي
function teamLogo(url, name) {
  if (!url) return '';

  return `
    <img
      class="fixture-team-logo"
      src="${escapeHTML(url)}"
      alt="${escapeHTML(name)}"
      loading="lazy"
      onerror="this.style.display='none'"
    >
  `;
}

// المباراة القادمة والنتيجة المباشرة
function renderNextMatch(match) {
  const matchCard = document.getElementById('matchCard');
  if (!matchCard) return;

  if (!match) {
    matchCard.innerHTML = '<p>لا توجد مباراة قادمة متاحة حاليًا</p>';
    return;
  }

  window.__nextMatchGraphic = match;
  const date = formatMatchDate(match.date);
  const isLive = ['IN_PLAY', 'LIVE', 'PAUSED'].includes(match.status);
  const hasScore =
    Number.isFinite(match.homeScore) &&
    Number.isFinite(match.awayScore);

  const score = hasScore
    ? `${match.homeScore} - ${match.awayScore}`
    : (isLive ? 'مباشرة' : 'VS');

  const status = isLive
    ? (match.status === 'PAUSED' ? 'استراحة' : 'مباشرة الآن')
    : matchStatus(match.status);

  const liveDetails = [
    match.clock && /^\d/.test(String(match.clock)) ? match.clock : '',
    match.statusDetail === 'halftime' ? 'بين الشوطين' : ''
  ].filter(Boolean).join(' • ');

  matchCard.innerHTML = `
    <div class="match-info">
      <p>${escapeHTML(match.competition)}</p>
      ${isLive ? '<p class="live-match-status">● مباشرة الآن</p>' : ''}
      <div class="match-teams">
        <div class="match-team">
          ${teamLogo(match.homeCrest, match.home)}
          <strong>${escapeHTML(match.home)}</strong>
        </div>
        <h3>${escapeHTML(score)}</h3>
        <div class="match-team">
          ${teamLogo(match.awayCrest, match.away)}
          <strong>${escapeHTML(match.away)}</strong>
        </div>
      </div>
      <p>${escapeHTML(status)}${liveDetails ? ' • ' + escapeHTML(liveDetails) : ''}</p>
      <p>${escapeHTML(date)}</p>
      
    </div>
  `;
}

// قوائم المباريات والنتائج، مع إبراز أي مباراة جارية
function renderFixtureList(elementId, matches, isResult = false) {
  const container = document.getElementById(elementId);
  if (!container) return;

  if (!Array.isArray(matches) || !matches.length) {
    container.innerHTML = '<p>لا توجد مباريات متاحة حاليًا</p>';
    return;
  }

  container.innerHTML = matches.slice(0, 3).map((match, index) => {
    window.__fixtureGraphics[elementId + '-' + index] = match;
    const date = formatMatchDate(match.date);
    const isLive = ['IN_PLAY', 'LIVE', 'PAUSED'].includes(match.status);
    const hasScore =
      Number.isFinite(match.homeScore) &&
      Number.isFinite(match.awayScore);
    const score = hasScore
      ? `${match.homeScore} - ${match.awayScore}`
      : (isLive ? 'مباشرة' : 'VS');

    return `
      <div class="fixture-item ${isLive ? 'fixture-live' : ''}">
        <div class="fixture-teams-row">
          <div class="fixture-team">
            ${teamLogo(match.homeCrest, match.home)}
            <strong>${escapeHTML(match.home)}</strong>
          </div>
          <b class="fixture-score">${escapeHTML((isResult || isLive) ? score : 'VS')}</b>
          <div class="fixture-team">
            ${teamLogo(match.awayCrest, match.away)}
            <strong>${escapeHTML(match.away)}</strong>
          </div>
        </div>
        <span class="fixture-meta">
          ${isLive ? '● مباشرة الآن • ' : ''}
          ${escapeHTML(match.competition)}
          ${date ? ' • ' + escapeHTML(date) : ''}
          ${isLive && match.clock && /^\d/.test(String(match.clock)) ? ' • ' + escapeHTML(match.clock) : ''}
        </span>
        
      </div>
    `;
  }).join('');
}

// تحديث نتيجة المباراة مباشرة من لوحة ESPN عند اقتراب موعدها أو أثناء لعبها
function normalizeLiveTeam(name) {
  const value = String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\b(fc|afc|cf|sc)\b/g, '')
    .replace(/[^a-z0-9]/g, '');

  if (value === 'acmilan' || value === 'milan') return 'milan';
  if (value === 'sunderlandafc' || value === 'sunderland') return 'sunderland';
  return value;
}

async function refreshLiveFixtureFromESPN(fixtures) {
  const match = fixtures && fixtures.nextMatch;
  if (!match || !match.date) return;

  const kickoff = new Date(match.date).getTime();
  const hoursFromKickoff = (kickoff - Date.now()) / 3600000;
  const isLive = ['IN_PLAY', 'LIVE', 'PAUSED'].includes(match.status);
  if (!isLive && (hoursFromKickoff > 6 || hoursFromKickoff < -4)) return;

  const leagues = {
    'الدوري الإنجليزي الممتاز': 'eng.1',
    'الدوري الأوروبي': 'uefa.europa',
    'كأس الرابطة الإنجليزية': 'eng.league_cup',
    'كأس الاتحاد الإنجليزي': 'eng.fa'
  };
  const league = leagues[match.competition];
  if (!league) return;

  try {
    const date = new Date(match.date).toISOString().slice(0, 10).replace(/-/g, '');
    const response = await fetch(
      'https://site.api.espn.com/apis/site/v2/sports/soccer/' + league +
      '/scoreboard?dates=' + date + '&limit=500',
      { cache: 'no-store' }
    );
    if (!response.ok) return;

    const data = await response.json();
    const event = (data.events || []).find(item => {
      const teams = item.competitions?.[0]?.competitors || [];
      const home = teams.find(team => team.homeAway === 'home');
      const away = teams.find(team => team.homeAway === 'away');
      return home && away &&
        normalizeLiveTeam(home.team?.displayName) === normalizeLiveTeam(match.home) &&
        normalizeLiveTeam(away.team?.displayName) === normalizeLiveTeam(match.away);
    });
    if (!event) return;

    const game = event.competitions?.[0];
    const teams = game?.competitors || [];
    const home = teams.find(team => team.homeAway === 'home');
    const away = teams.find(team => team.homeAway === 'away');
    if (!home || !away) return;

    const state = game.status?.type?.state;
    const detail = String(game.status?.type?.shortDetail || game.status?.type?.detail || '');
    match.status = state === 'in'
      ? (/half|break/i.test(detail) ? 'PAUSED' : 'IN_PLAY')
      : state === 'post' ? 'FINISHED'
      : state === 'pre' ? 'SCHEDULED'
      : match.status;
    match.homeScore = home.score !== undefined && home.score !== '' ? Number(home.score) : null;
    match.awayScore = away.score !== undefined && away.score !== '' ? Number(away.score) : null;
    match.clock = game.status?.displayClock || null;
    match.statusDetail = detail || null;

    for (const list of [fixtures.upcomingFixtures, fixtures.recentResults]) {
      const same = (list || []).find(item =>
        normalizeLiveTeam(item.home) === normalizeLiveTeam(match.home) &&
        normalizeLiveTeam(item.away) === normalizeLiveTeam(match.away)
      );
      if (same) Object.assign(same, match);
    }
  } catch (error) {
    console.warn('تعذر تحديث النتيجة المباشرة من ESPN:', error);
  }
}

// تحميل المباريات
async function loadFixtures() {
  try {
    const response = await fetch('fixtures.json?v=' + Date.now());

    if (!response.ok) {
      throw new Error('تعذر تحميل المباريات');
    }

    const fixtures = await response.json();
    await refreshLiveFixtureFromESPN(fixtures);

    renderNextMatch(fixtures.nextMatch);

    renderFixtureList('recentResults', fixtures.recentResults, true);
    renderFixtureList('upcomingFixtures', fixtures.upcomingFixtures);

    console.log('تم تحميل المباريات بنجاح');

  } catch (error) {
    console.error('Fixtures:', error);
  }
}

// تحديث بيانات المباراة دوريًا أثناء بقاء الصفحة مفتوحة
if (typeof window !== 'undefined' && !window.__fixturesRefreshStarted) {
  window.__fixturesRefreshStarted = true;
  window.setInterval(loadFixtures, 60 * 1000);
}

// التحقق من صلاحية العنوان العربي
function isValidArabicTitle(title) {
  const value = String(title || '').trim();

  if (value.length < 5) return false;
  if (!/[\u0600-\u06FF]/.test(value)) return false;
  if (/^[\s*#|._\-–—…]+$/.test(value)) return false;
  if (/^\*+\s*\*+$/.test(value)) return false;

  return true;
}

// تنظيف نص الخبر
function cleanNewsText(text) {
  return String(text || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s*\[\s*(?:\.{2,}|…)\s*\]\s*/g, ' ')
    .replace(/\s*(?:…|\.{3,})\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// فلترة الأخبار
function filterValidNews(news) {
  if (!Array.isArray(news)) return [];

  return news.filter(item => {
    return (
      item &&
      isValidArabicTitle(item.titleAr) &&
      item.url &&
      /^https?:\/\//i.test(item.url)
    );
  });
}

// رابط المقال داخل الموقع
function getArticlePage(item) {
  if (
    item.shareUrl &&
    /^https?:\/\//i.test(item.shareUrl)
  ) {
    return item.shareUrl;
  }

  if (
    item.articlePath &&
    /^news\/[a-f0-9]{12}\.html$/i.test(item.articlePath)
  ) {
    return new URL(item.articlePath, SITE_URL).href;
  }

  return SITE_URL;
}

// شريط الأخبار العاجلة
function renderBreakingNews(news) {
  if (document.getElementById('allNewsGrid')) return;

  let bar = document.getElementById('breakingNewsBar');

  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'breakingNewsBar';
    bar.className = 'breaking-news-bar';

    const nav = document.querySelector('.main-nav');

    if (nav) {
      nav.insertAdjacentElement('afterend', bar);
    } else {
      const main = document.querySelector('main');
      if (main) main.insertAdjacentElement('beforebegin', bar);
    }
  }

  const now = Date.now();
  const oneDay = 24 * 60 * 60 * 1000;

  const breakingItems = news
    .filter(item => {
      if (item.breaking !== true) return false;

      const dateValue = item.publishedAt || item.date;
      if (!dateValue) return false;

      const publishedTime = new Date(dateValue).getTime();

      if (Number.isNaN(publishedTime)) return false;

      const age = now - publishedTime;

      return age >= 0 && age <= oneDay;
    })
    .sort((a, b) => {
      return new Date(b.publishedAt || b.date) -
             new Date(a.publishedAt || a.date);
    });

  if (!breakingItems.length) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }

  const latest = breakingItems[0];
  const articlePage = getArticlePage(latest);

  bar.hidden = false;

  bar.innerHTML = `
    <span class="breaking-label">عاجل</span>

    <a class="breaking-news-link"
       href="${escapeHTML(articlePage)}">
      ${escapeHTML(cleanNewsText(latest.titleAr))}
    </a>

    <span class="breaking-arrow">←</span>
  `;
}

// تحميل الأخبار
async function loadNews() {
  const featured = document.getElementById('featuredNews');
  const newsGrid = document.getElementById('newsGrid');
  const allNewsGrid = document.getElementById('allNewsGrid');

  try {
    const response = await fetch('news.json?v=' + Date.now());

    if (!response.ok) {
      throw new Error('تعذر تحميل الأخبار');
    }

    const news = await response.json();
    const validNews = filterValidNews(news);

    if (!validNews.length) {
      throw new Error('لا توجد أخبار عربية صالحة حاليًا');
    }

    function newsCard(item, isFeatured = false) {
      const title = cleanNewsText(item.titleAr);
      const summary = cleanNewsText(item.summaryAr || '');
      const date = item.publishedAt || item.date || '';
      const originalUrl = item.url || '';
      const imageUrl = item.image || '';

      const articlePage = getArticlePage(item);

      const xTitle = title.length > 95 ? title.slice(0, 92).trimEnd() + '…' : title;
      const shareText = [
        xTitle,
        '',
        'التفاصيل:',
        articlePage
      ].join('\n');

      const shareLink =
        'https://twitter.com/intent/tweet?text=' +
        encodeURIComponent(shareText);

      const whatsappLink =
        'https://api.whatsapp.com/send?text=' +
        encodeURIComponent(shareText);

      const newsImage = imageUrl
        ? `
          <a class="news-image-link"
             href="${escapeHTML(articlePage)}">
            <img class="news-image"
              src="${escapeHTML(imageUrl)}"
              alt="${escapeHTML(title)}"
              loading="lazy"
              onerror="this.parentElement.style.display='none'">
          </a>
        `
        : '';

      return `
        <article class="${isFeatured ? 'featured-news' : 'news-card'}">

          ${newsImage}

          <span class="${isFeatured ? 'eyebrow' : 'tag'}">
            ${escapeHTML(item.category || 'أخبار سندرلاند')}
          </span>

          ${isFeatured ? '<h2>' : '<h3>'}
            <a href="${escapeHTML(articlePage)}"
               class="news-title-link">
              ${escapeHTML(title)}
            </a>
          ${isFeatured ? '</h2>' : '</h3>'}

          ${summary ? `<p>${escapeHTML(summary)}</p>` : ''}

          <small>${escapeHTML(date)}</small>

          <div class="news-actions">

            <a class="read-news-link"
               href="${escapeHTML(articlePage)}">
              اقرأ الخبر
            </a>

            <a class="share-x-link"
               href="${escapeHTML(shareLink)}"
               target="_blank"
               rel="noopener noreferrer">
              𝕏 مشاركة
            </a>

            <a class="share-whatsapp-link"
               href="${escapeHTML(whatsappLink)}"
               target="_blank"
               rel="noopener noreferrer">
              واتساب مشاركة
            </a>

            <a class="original-news-link"
               href="${escapeHTML(originalUrl)}"
               target="_blank"
               rel="noopener noreferrer">
              المصدر الأصلي
            </a>

          </div>

        </article>
      `;
    }

    if (allNewsGrid) {
      const searchInput = document.getElementById('newsSearch');
      const sourceSelect = document.getElementById('newsSource');
      const sortSelect = document.getElementById('newsSort');
      const resultCount = document.getElementById('newsResultCount');

      const sources = [...new Set(validNews
        .map(item => String(item.source || '').trim())
        .filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ar'));

      if (searchInput) {
        searchInput.value = new URLSearchParams(window.location.search).get('q') || '';
      }

      if (sourceSelect) {
        sourceSelect.innerHTML = '<option value="">كل المصادر</option>' +
          sources.map(source =>
            `<option value="${escapeHTML(source)}">${escapeHTML(source)}</option>`
          ).join('');
      }

      function renderAllNews() {
        const query = String(searchInput?.value || '').trim().toLocaleLowerCase('ar');
        const selectedSource = sourceSelect?.value || '';
        const sortOrder = sortSelect?.value || 'newest';

        const filtered = validNews.filter(item => {
          const searchable = [
            item.titleAr,
            item.title,
            item.summaryAr,
            item.summary,
            item.source,
            item.category
          ].filter(Boolean).join(' ').toLocaleLowerCase('ar');

          return (!query || searchable.includes(query)) &&
            (!selectedSource || item.source === selectedSource);
        });

        filtered.sort((a, b) => {
          const dateA = new Date(a.publishedAt || a.date || 0).getTime() || 0;
          const dateB = new Date(b.publishedAt || b.date || 0).getTime() || 0;
          return sortOrder === 'oldest' ? dateA - dateB : dateB - dateA;
        });

        if (resultCount) {
          resultCount.textContent = `عرض ${filtered.length} من أصل ${validNews.length} خبر`;
        }

        allNewsGrid.innerHTML = filtered.length
          ? filtered.map(item => newsCard(item)).join('')
          : '<div class="news-empty-state"><strong>ما لقينا أخبار تطابق بحثك</strong><p>جرّب كلمة ثانية أو غيّر مصدر الخبر.</p></div>';
      }

      searchInput?.addEventListener('input', renderAllNews);
      sourceSelect?.addEventListener('change', renderAllNews);
      sortSelect?.addEventListener('change', renderAllNews);
      renderAllNews();
      return;
    }

    renderBreakingNews(validNews);

    // تعرض الرئيسية الخبر الأبرز ثم ثلاثة أخبار إضافية؛ الأرشيف يحتفظ بكل الأخبار.
    const latestNews = [...validNews]
      .filter(item => /^https?:\/\//i.test(String(item.image || '').trim()))
      .sort((a, b) => {
        const dateA = new Date(a.publishedAt || a.date || 0).getTime() || 0;
        const dateB = new Date(b.publishedAt || b.date || 0).getTime() || 0;
        return dateB - dateA;
      })
      .slice(0, 4);

    if (featured) {
      featured.innerHTML = latestNews.length
        ? latestNews.map((item, index) => newsCard(item, index === 0)).join('')
        : '<p>لا يوجد حاليًا خبر بصورة متاحة للعرض في الرئيسية. يمكنك متابعة جميع الأخبار من الأرشيف.</p>';
    }

    if (newsGrid) {
      newsGrid.innerHTML = '';
    }

  } catch (error) {
    console.error('News:', error);

    if (featured) {
      featured.textContent = 'تعذر تحميل الأخبار حالياً';
    }

    if (newsGrid) {
      newsGrid.textContent = 'تعذر تحميل الأخبار حالياً';
    }

    if (allNewsGrid) {
      allNewsGrid.textContent = 'تعذر تحميل الأخبار حالياً';
    }
  }
}

// مركز إصابات وغيابات سندرلاند
async function loadAvailability() {
  const grid = document.getElementById('availabilityGrid');
  if (!grid) return;

  const summary = document.getElementById('availabilitySummary');
  const updated = document.getElementById('availabilityUpdated');
  const filters = document.getElementById('availabilityFilters');

  try {
    const response = await fetch('availability.json?v=' + Date.now());
    if (!response.ok) throw new Error('تعذر تحميل بيانات الغيابات');

    const data = await response.json();
    if (!Array.isArray(data.players)) throw new Error('صيغة بيانات الغيابات غير صحيحة');

    const players = data.players.filter(player =>
      player && player.name && player.status && player.type
    );

    const counts = {
      injury: players.filter(player => player.type === 'injury').length,
      doubt: players.filter(player => player.type === 'doubt').length,
      suspension: players.filter(player => player.type === 'suspension').length
    };

    if (summary) {
      summary.innerHTML = `
        <div class="availability-stat"><strong>${players.length}</strong><span>حالات مسجلة</span></div>
        <div class="availability-stat"><strong>${counts.injury}</strong><span>إصابات</span></div>
        <div class="availability-stat"><strong>${counts.doubt}</strong><span>تحت التقييم</span></div>
        <div class="availability-stat"><strong>${counts.suspension}</strong><span>إيقافات</span></div>
      `;
    }

    function render(filter = 'all') {
      const visible = filter === 'all'
        ? players
        : players.filter(player => player.type === filter);

      grid.innerHTML = visible.length ? visible.map(player => {
        const statusClass = player.type === 'suspension'
          ? 'suspension'
          : player.type === 'doubt' ? 'doubt' : 'injury';

        const sourceLink = player.sourceUrl
          ? `<a href="${escapeHTML(player.sourceUrl)}" target="_blank" rel="noopener noreferrer">مصدر التحديث ↗</a>`
          : '';

        return `
          <article class="availability-card">
            <div class="availability-card-top">
              <span class="availability-role">${escapeHTML(player.role || 'لاعب')}</span>
              <span class="availability-status ${statusClass}">${escapeHTML(player.status)}</span>
            </div>
            <h3>${escapeHTML(player.name)}</h3>
            <p class="availability-reason">${escapeHTML(player.reason)}</p>
            <div class="availability-return">
              <span>العودة المتوقعة</span>
              <strong>${escapeHTML(player.returnDate || 'غير محدد')}</strong>
            </div>
            ${player.note ? `<p class="availability-note">${escapeHTML(player.note)}</p>` : ''}
            <div class="availability-source">${sourceLink}</div>
          </article>
        `;
      }).join('') : '<div class="availability-empty">لا توجد حالات ضمن هذا التصنيف حاليًا.</div>';
    }

    if (filters) {
      filters.querySelectorAll('[data-filter]').forEach(button => {
        button.addEventListener('click', () => {
          filters.querySelectorAll('[data-filter]').forEach(item => {
            const active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', String(active));
          });
          render(button.dataset.filter || 'all');
        });
      });
    }

    render();
    if (updated && (data.checkedAt || data.updatedAt)) {
      const checkedAt = data.checkedAt || data.updatedAt;
      const checkedDate = new Date(checkedAt);
      const isStale = Number.isFinite(checkedDate.getTime()) && Date.now() - checkedDate.getTime() > 36 * 60 * 60 * 1000;
      updated.textContent = (isStale ? 'تنبيه: آخر تحقق قديم — ' : 'آخر تحقق من البيانات: ') +
        checkedDate.toLocaleString('ar-SA', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'Asia/Riyadh'
        }) + ' بتوقيت مكة';
    }
  } catch (error) {
    console.error('Availability:', error);
    if (grid) grid.innerHTML = '<p>تعذر تحميل تحديثات الإصابات والغيابات حاليًا.</p>';
    if (summary) summary.textContent = 'بيانات الغيابات غير متاحة مؤقتًا';
  }
}

// إنشاء بطاقة لاعب قابلة للضغط بدون عبارة عرض الملف
function createPlayerCard(player) {
  const name = escapeHTML(player.name || 'لاعب سندرلاند');
  const number = escapeHTML(player.number ?? '');
  const role = escapeHTML(player.role || '');
  const image = String(player.image || '').trim();

  const playerUrl =
    'player.html?name=' + encodeURIComponent(player.name || '');

  const imageContent = image
    ? `
      <img
        src="${escapeHTML(image)}"
        alt="${name}"
        loading="lazy"
        onerror="this.parentElement.classList.add('no-image'); this.remove();"
      >
    `
    : '<div class="player-image-placeholder">SAFC</div>';

  return `
    <a
      class="squad-card squad-card-link"
      href="${escapeHTML(playerUrl)}"
      aria-label="عرض بيانات ${name}"
    >
      <div class="squad-player-image ${image ? '' : 'no-image'}">
        ${imageContent}
      </div>

      <span class="squad-player-number">${number}</span>
      <h3>${name}</h3>
      <p>${role}</p>
      <small class="squad-player-physical">
        الطول: ${player.heightCm ? escapeHTML(player.heightCm + ' سم') : '—'}
        · الوزن: ${player.weightKg ? escapeHTML(player.weightKg + ' كجم') : '—'}
      </small>
    </a>
  `;
}

// تحميل قائمة لاعبي سندرلاند
async function loadSquad() {
  const squadGrid = document.getElementById('squadGrid');
  if (!squadGrid) return;

  squadGrid.innerHTML = '<p>جارٍ تحميل قائمة اللاعبين...</p>';

  try {
    const response = await fetch(
      new URL('squad.json?v=' + Date.now(), SITE_URL)
    );

    if (!response.ok) {
      throw new Error(`خطأ تحميل قائمة اللاعبين: ${response.status}`);
    }

    const squadData = await response.json();

    if (!squadData || !Array.isArray(squadData.squad)) {
      throw new Error('صيغة squad.json غير صحيحة');
    }

    const players = squadData.squad.filter(player =>
      player &&
      typeof player.name === 'string' &&
      player.name.trim()
    );

    if (!players.length) {
      squadGrid.innerHTML =
        '<p>لا توجد قائمة لاعبين متاحة حاليًا</p>';
      return;
    }

    squadGrid.innerHTML = players.map(createPlayerCard).join('');

    const squadSearch = document.getElementById('squadSearch');
    const squadSearchEmpty = document.createElement('p');
    squadSearchEmpty.className = 'squad-search-empty';
    squadSearchEmpty.textContent = 'لا توجد نتائج مطابقة لبحثك.';
    squadSearchEmpty.hidden = true;
    squadGrid.after(squadSearchEmpty);
    squadSearch?.addEventListener('input', () => {
      const query = squadSearch.value.trim().toLocaleLowerCase('ar');
      const cards = [...squadGrid.querySelectorAll('.player-card, article, [data-player-card]')];
      let visibleCount = 0;
      cards.forEach(card => {
        const matches = !query || card.textContent.toLocaleLowerCase('ar').includes(query);
        card.hidden = !matches;
        if (matches) visibleCount++;
      });
      squadSearchEmpty.hidden = visibleCount > 0;
    });

    console.log(
      `تم تحميل ${players.length} لاعبًا من squad.json`,
      squadData.updatedAt || ''
    );

  } catch (error) {
    console.error('Squad:', error);

    squadGrid.innerHTML =
      '<p>تعذر تحميل قائمة اللاعبين حاليًا. حاول تحديث الصفحة.</p>';
  }
}

// جداول ترتيب البطولات
function getStandingsDisplayName(teamName) {
  const name = String(teamName || '').trim();
  const shortNames = {
    'Brighton & Hove Albion FC': 'Brighton',
    'Brighton & Hove Albion': 'Brighton',
    'Tottenham Hotspur FC': 'Tottenham',
    'Tottenham Hotspur': 'Tottenham'
  };
  return shortNames[name] || name;
}

function renderStandingsTable(rows, bodyId) {
  const body = document.getElementById(bodyId);
  if (!body) return;

  if (!Array.isArray(rows) || !rows.length) {
    body.innerHTML = '<tr><td colspan="8">لا توجد بيانات للترتيب حاليًا</td></tr>';
    return;
  }

  body.innerHTML = rows.map(team => `
    <tr class="${team.sunderland ? 'sunderland-row' : ''}">
      <td>${escapeHTML(team.pos)}</td>
      <td class="team-cell">
        <img class="club-crest" src="${escapeHTML(team.crest || '')}" alt="${escapeHTML(team.team)}" loading="lazy" onerror="this.style.display='none'">
        <span>${escapeHTML(getStandingsDisplayName(team.team))}</span>
      </td>
      <td>${escapeHTML(team.played)}</td>
      <td>${escapeHTML(team.won)}</td>
      <td>${escapeHTML(team.draw)}</td>
      <td>${escapeHTML(team.lost)}</td>
      <td>${escapeHTML(team.gd)}</td>
      <td>${escapeHTML(team.pts)}</td>
    </tr>
  `).join('');
}

function renderTable(rows) {
  renderStandingsTable(rows, 'plTableBody');
}

// عرض جدول الدوري الإنجليزي المحلي مؤقتًا
renderTable(data.table || []);

function formatStandingsUpdate(value) {
  if (!value) return 'ترتيب الفرق';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'ترتيب الفرق';
  return 'آخر تحديث: ' + new Intl.DateTimeFormat('ar-SA', {
    timeZone: 'Asia/Riyadh', day: 'numeric', month: 'short',
    hour: 'numeric', minute: '2-digit'
  }).format(date);
}

// تحديث جدول الدوري الإنجليزي
async function loadLiveTable() {
  try {
    const response = await fetch('live-data.json?v=' + Date.now());
    if (!response.ok) throw new Error('تعذر تحميل بيانات الدوري الإنجليزي');
    const liveData = await response.json();
    if (!Array.isArray(liveData.table) || !liveData.table.length) {
      throw new Error('جدول الدوري الإنجليزي فارغ');
    }
    renderTable(liveData.table);
    const updated = document.getElementById('premierUpdated');
    if (updated) updated.textContent = formatStandingsUpdate(liveData.updatedAt);
  } catch (error) {
    console.error('Premier League standings:', error);
  }
}

// تحديث جدول الدوري الأوروبي من بيانات UEFA
async function loadEuropaTable() {
  const body = document.getElementById('europaTableBody');
  const updated = document.getElementById('europaUpdated');
  try {
    const response = await fetch('europa-data.json?v=' + Date.now());
    if (!response.ok) throw new Error('تعذر تحميل بيانات الدوري الأوروبي');
    const europaData = await response.json();
    if (!Array.isArray(europaData.table) || !europaData.table.length) {
      throw new Error('جدول الدوري الأوروبي فارغ');
    }
    renderStandingsTable(europaData.table, 'europaTableBody');
    if (updated) updated.textContent = formatStandingsUpdate(europaData.updatedAt);
  } catch (error) {
    console.error('Europa League standings:', error);
    if (body) body.innerHTML = '<tr><td colspan="8">تعذر تحميل الترتيب حاليًا، حاول لاحقًا.</td></tr>';
    if (updated) updated.textContent = 'مصدر البيانات: UEFA';
  }
}

// التبديل بين جدولي البطولتين
document.querySelectorAll('[data-standings-tab]').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.standingsTab;
    document.querySelectorAll('[data-standings-tab]').forEach(tab => {
      const active = tab === button;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.getElementById('premierPanel').hidden = selected !== 'premier';
    document.getElementById('europaPanel').hidden = selected !== 'europa';
  });
});

// فلتر سريع لإظهار سندرلاند وحده في جدول الدوري الأوروبي.
const europaOnlyButton = document.getElementById('europaSunderlandOnly');
if (europaOnlyButton) {
  europaOnlyButton.addEventListener('click', () => {
    const onlySunderland = europaOnlyButton.getAttribute('aria-pressed') !== 'true';
    europaOnlyButton.setAttribute('aria-pressed', String(onlySunderland));
    europaOnlyButton.textContent = onlySunderland ? 'عرض جميع الفرق' : 'سندرلاند فقط';
    document.querySelectorAll('#europaTableBody tr').forEach(row => {
      row.hidden = onlySunderland && !row.classList.contains('sunderland-row');
    });
  });
}

// قائمة الجوال
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const opened = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', opened);
  });

  // إغلاق قائمة الجوال تلقائيًا بعد اختيار أي رابط
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// السنة الحالية
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// تشغيل الموقع
loadNews();
loadAvailability();
loadSquad();
loadLiveTable();
loadEuropaTable();
loadFixtures();


// أدوات تجربة القراءة: الوضع الليلي مع حفظ اختيار الزائر
(function initReadingPreferences() {
  const storageKey = 'sunderlandArabicTheme';
  let savedTheme = 'light';

  try {
    savedTheme = localStorage.getItem(storageKey) || 'light';
  } catch (error) {
    // يستمر الزر بالعمل حتى إذا كان التخزين المحلي غير متاح
  }

  const header = document.querySelector('.top-inner, .site-header .container');
  if (!header) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.setAttribute('aria-pressed', String(savedTheme === 'dark'));

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark-theme', isDark);
    button.textContent = isDark ? '☀️ الوضع الفاتح' : '🌙 الوضع الليلي';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الليلي');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? '#17191f' : '#ffffff';
  }

  button.addEventListener('click', function () {
    const nextTheme = document.documentElement.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch (error) {
      // لا يمنع تعذر الحفظ التبديل في الصفحة الحالية
    }
  });

  header.appendChild(button);
  applyTheme(savedTheme);
})();

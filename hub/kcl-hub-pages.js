/* KCL 허브(kclhub.imweb.me) 화면 나누기·5초 슬라이드·코드 한 번 입력·처음 사용 안내 (2026-12-30)
   아임웹 공통 코드(Footer)의 짧은 불러오기 코드가 이 파일을 홈에서만 불러옵니다. 그 불러오기 코드를 지우면 예전 화면으로 돌아갑니다. */
(function(){
if(window.__kclPages)return;
var P0=location.pathname;if(P0!=='/'&&P0!==''&&!/^\/index(\.html)?$/.test(P0))return;
/* 스타일: 같은 폴더의 kcl-hub-pages.css */
(function(){if(document.getElementById('kpg-css'))return;var l=document.createElement('link');l.id='kpg-css';l.rel='stylesheet';l.href='https://ktvwin-pixel.github.io/kcl-education-portal/hub/kcl-hub-pages.css?v=20261231y';document.head.appendChild(l)})();
window.__kclPages=1;
var P=location.pathname;if(P!=='/'&&P!==''&&!/^\/index(\.html)?$/.test(P))return;
var KH=document.querySelector('.kclh');if(!KH)return;
var API='https://script.google.com/macros/s/AKfycbyycom38BvEWaeRcOz2WRwT3oSCJwsUEj-vva5Dxr7zanve7BuAX6rs_luTf47sAx9Z/exec';
var JOIN='/site_join_type_choice?back_url=Lw%3D%3D',LOGIN='/login?back_url=Lw%3D%3D';
var APPDOM=/^https:\/\/kcl-communication\.safellee\.chatgpt\.site\/kcl-instructor\//;
var CDN='https://cdn.imweb.me/thumbnail/20261217/';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function isGuest(){if(window.IS_GUEST===false)return false;if(window.MEMBER_UID)return false;if(/(^|;\s*)_imweb_login_state=Y(;|$)/.test(document.cookie))return false;return true}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v)}catch(e){}}
function post(o){return fetch(API,{method:'POST',body:JSON.stringify(o)}).then(function(r){return r.json()})}

/* ---------- 1. 화면(페이지) 나누기 ---------- */
var PAGES=[
 {k:'home',t:'홈',ids:[]},
 {k:'guide',t:'이용 안내',ids:['kcl-guide','kcl-ways']},
 {k:'apps',t:'웹앱',ids:['kcl-apps','kcl-find']},
 {k:'class',t:'수업·강사 코드',ids:['kcl-class']},
 {k:'course',t:'교육·강사양성',ids:['kcl-course','kcl-teamedu']},
 {k:'room',t:'나의 강의실',ids:['kcl-classroom']},
 {k:'region',t:'권역 본부',ids:['kcl-region']},
 {k:'price',t:'가격 안내',ids:['kcl-price']},
 {k:'contact',t:'문의',ids:['kcl-ai','kcl-contact']},
 {k:'links',t:'연계 사이트',ids:['kcl-links']}
];
var ALWAYS=[];/* 위 두 띠(.kcl-top, 2027 안내)와 .legal 은 늘 보임 */
var kids=[].slice.call(KH.children);
var HERO=$('#kcl-top',KH),TRUST=$('.trust',KH),PATHS=$('#kcl-paths',KH),LEGAL=$('.legal',KH);
var FORMSEC=(function(){var w=document.getElementById('w20261212e98bba5a48f48');return w?w.closest('[class*=section_wrap]'):null})();
function pageOfId(id){
 if(!id)return null;var t=document.getElementById(id);if(!t)return null;
 for(var i=0;i<PAGES.length;i++){var p=PAGES[i];for(var j=0;j<p.ids.length;j++){var s=document.getElementById(p.ids[j]);if(s&&(s===t||s.contains(t)))return p.k}}
 if(FORMSEC&&FORMSEC.contains(t))return 'contact';
 if(t===HERO||(PATHS&&PATHS.contains(t)))return 'home';
 return null;
}
var NAV,NAVSP,HOME,SLIDER,CUR='';
function show(k){
 CUR=k;KH.setAttribute('data-kpg',k);
 var p=PAGES.filter(function(x){return x.k===k})[0]||PAGES[0];
 kids=[].slice.call(KH.children);/* 다른 스크립트가 나중에 띠를 끼워 넣어도 순서가 아니라 무엇인지로 가립니다 */
 kids.forEach(function(e){
  if(e===HOME||e===TRUST){e.style.display=k==='home'?'':'none';return}
  if(e===HERO){e.style.display='none';return}
  if(e===LEGAL||e===NAV||e===NAVSP||!e.id){e.style.display='';return}
  e.style.display=p.ids.indexOf(e.id)>=0?'':'none';
 });
 if(FORMSEC)FORMSEC.style.display=k==='contact'?'':'none';
 if(NAV)$$('a',NAV).forEach(function(a){var on=a.getAttribute('data-k')===k;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(NAV){var oa=$('a.on',NAV),ni=$('.kpg-navin',NAV);if(oa&&ni)ni.scrollLeft=Math.max(0,oa.offsetLeft-16)}
 if(k==='apps')appsTab(null);
 document.title=(k==='home'?'':p.t+' · ')+'KOREA CONTENTS LAB';
 if(k==='home')slideStart();else slideStop();
}
function hdrH(){var w=document.getElementById('doz_header_wrap');if(!w)return 0;var f=[w].concat([].slice.call(w.querySelectorAll('*'))).filter(function(x){var c=getComputedStyle(x);return (c.position==='fixed'||c.position==='sticky')&&x.offsetHeight>30})[0];if(!f)return 0;var r=f.getBoundingClientRect();return r.top<=1&&r.bottom>0&&r.bottom<200?Math.round(r.bottom):0}
function stickNav(){if(!NAV)return;NAV.style.top=hdrH()+'px';if(NAVSP)NAVSP.style.height=NAV.offsetHeight+'px'}
function topOf(e){return e.getBoundingClientRect().top+scrollY-hdrH()-(NAV?NAV.offsetHeight:0)-8}
function go(id,push){
 var k=id==null?'home':pageOfId(id);if(!k)return false;
 if(id&&/^kcl-(cls|free|org|biz|mem|edu)$/.test(id)){show('apps');appsTab(id==='kcl-mem'||id==='kcl-edu'?'kcl-org':id);}
 else if(id==='kcl-find'){show('apps');appsTab('kcl-find');}
 else show(k);
 if(push!==false){var h=id?'#'+id:location.pathname;try{history.pushState({kpg:id||''},'',h)}catch(e){}}
 var t=id&&document.getElementById(id);var pids=(PAGES.filter(function(x){return x.k===k})[0]||{ids:[]}).ids;var first=pids[0];
 setTimeout(function(){
  if(t&&id!==first&&id!=='kcl-top'&&!/^kcl-(cls|free|org|biz|find)$/.test(id))window.scrollTo({top:topOf(t),behavior:'auto'});
  else{var y=0;if(k!=='home'&&NAVSP){y=Math.max(0,NAVSP.getBoundingClientRect().top+scrollY-hdrH())}window.scrollTo({top:y,behavior:'auto'});if(k!=='home'){setTimeout(function(){alignTop(k)},120);setTimeout(function(){alignTop(k)},450)}}
  pageTour(k,id);
 },30);
 return true;
}
/* 페이지를 바꾼 뒤 그 페이지 첫 칸이 메뉴 띠 바로 아래 오도록 맞춥니다(헤더 높이가 바뀌는 휴대폰 대비) */
function alignTop(k){if(CUR!==k||!NAV)return;var fs=[].slice.call(KH.children).filter(function(e){return e.id&&e!==HERO&&e.offsetHeight>0})[0];if(!fs)return;var d=fs.getBoundingClientRect().top-NAV.getBoundingClientRect().bottom;if(Math.abs(d)>2)window.scrollBy(0,d)}
function hashId(h){h=String(h||'').replace(/^.*#/,'');try{h=decodeURIComponent(h)}catch(e){}return /^[A-Za-z][\w-]*$/.test(h)?h:''}
/* 기존 회원 안내 팝업이 클릭을 먼저 막아도 화면은 바꿔 둡니다(팝업에서 '둘러보기'를 누르면 그 화면이 보이게). */
window.addEventListener('click',function(ev){
 var a=ev.target&&ev.target.closest?ev.target.closest('a[href]'):null;if(!a)return;
 var nk=a.closest('.kpg-nav')&&a.getAttribute('data-k');
 if(nk){ev.preventDefault();ev.stopImmediatePropagation();ev.__kpgDone=1;/* 메뉴 띠에서는 예전 가입 안내 창을 띄우지 않음(대표님 12-31) */var np=PAGES.filter(function(x){return x.k===nk})[0];if(np)go(np.ids[0]||null);return}
 if(a.closest('.kpg-slider')||a.closest('.kpg-nav')||(a.matches('#kcl-org a.open')&&!a.__kpgApp))return;
 var h=a.getAttribute('href')||'';if(!/^(\/|\/index)?#/.test(h))return;
 if(a.target&&a.target!=='_self')return;
 var id=hashId(h);
 if(!id){ev.preventDefault();go(null);return}
 if(pageOfId(id)||id==='kcl-find'){ev.preventDefault();var m=$('#mobile_slide_menu_wrap .slide-close');if(m&&a.closest('#mobile_slide_menu_wrap'))try{m.click()}catch(e){}go(id)}
},true);
window.addEventListener('popstate',function(){var id=hashId(location.hash);go(id||null,false)});
window.addEventListener('hashchange',function(){var id=hashId(location.hash);if(id&&pageOfId(id))go(id,false)});
/* 머리말 검색창: 검색하면 웹앱 화면의 '검색으로 찾기'로 */
/* 머리말 검색창: 웹앱만이 아니라 사이트 안 모든 안내(메뉴·가격·강사양성·강의실·문의 등)를 낱말로 찾습니다(대표님 12-31) */
var LOCK=(function(){var on=0,allow=[],keys={ArrowUp:1,ArrowDown:1,PageUp:1,PageDown:1,Home:1,End:1,' ':1,Spacebar:1};
 function inAllow(t){return allow.some(function(a){return a&&t&&a.contains(t)})}
 function stop(e){if(!inAllow(e.target))e.preventDefault()}
 function key(e){var t=e.target;if(!keys[e.key])return;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName)))return;if(inAllow(t))return;e.preventDefault()}
 return {on:function(a){allow=(a||[]).filter(Boolean);if(on++)return;window.addEventListener('wheel',stop,{passive:false,capture:true});window.addEventListener('touchmove',stop,{passive:false,capture:true});window.addEventListener('keydown',key,true);document.documentElement.classList.add('kpg-lock')},
  off:function(){if(!on)return;if(--on)return;allow=[];window.removeEventListener('wheel',stop,{capture:true});window.removeEventListener('touchmove',stop,{capture:true});window.removeEventListener('keydown',key,true);document.documentElement.classList.remove('kpg-lock')},
  add:function(a){if(a)allow.push(a)}}})();
var SKEY={guide:'이용 안내 사용법 처음 시작 방법 가입 회원가입 로그인 로그아웃 코드 종류 튜토리얼 도움말 순서 취소 환불 청약철회 철회 해지 위약금',apps:'웹앱 앱 게임 체험 도구 실습 무료 연습 자막 살얼음 점검 브리핑',class:'수업 수업 코드 강사 코드 교육 코드 조 코드 이용 코드 교육생 입장 코드 입력 진행자',course:'교육 강사양성 강사 양성 보수교육 수료 과정 강의 출강 맞춤 교육 팀 교육',room:'나의 강의실 강의실 교육센터 입장 수강',region:'권역 지역 본부 지사 시도 운영본부 수도권 강원 충청 호남 대경 동남 제주',price:'가격 요금 비용 금액 결제 구매 이용권 부가세 환불 취소 할인 연간 월간 1회 진행자 추가 맞춤형 소통 웹앱',contact:'문의 상담 견적 연락 전화 메일 이메일 AI 전략 도입 신청',links:'블로그 연계 사이트 카페 바로가기'};
function sTerms(q){return String(q||'').toLowerCase().replace(/[^\w가-힣\s]/g,' ').split(/\s+/).filter(function(w){return w.length>0}).slice(0,6)}
function sHas(t,terms){t=String(t||'').toLowerCase();return terms.every(function(w){return t.indexOf(w)>=0})}
function sAny(t,terms){t=String(t||'').toLowerCase();return terms.filter(function(w){return t.indexOf(w)>=0}).length}
function sBlocks(){var out=[];PAGES.forEach(function(p){if(p.k==='home'||p.k==='apps')return;p.ids.forEach(function(id){var S=document.getElementById(id);if(!S)return;
  $$('.kp-c,details,li,h2,h3,h4',S).forEach(function(b){if(b.closest('.kpg-sr'))return;var blk=/^H[234]$/.test(b.tagName)?b:b;var head=(/^H[234]$/.test(b.tagName)?b.textContent:(($('summary,h3,h4,.kp-h strong,b,strong',b)||{}).textContent||'')).replace(/\s+/g,' ').trim();var txt=b.textContent.replace(/\s+/g,' ').trim();if(!txt||txt.length>1800)return;var pc=b.tagName!=='LI'&&b.parentElement&&b.parentElement.closest('.kp-c');if(pc){var ch=(($('.kp-h strong',pc)||{}).textContent||'').trim();if(ch)head=ch+' · '+head}if(b.tagName==='LI'){var gp=b.parentElement&&b.parentElement.parentElement,hb=gp&&$('h3,h4',gp);head=head.replace(/[:：]\s*$/,'');if(hb&&hb.textContent.trim()!==head)head=hb.textContent.trim()+(head?' · '+head:'')}if(/^H[234]$/.test(b.tagName)){var nx=b.nextElementSibling;if(nx&&nx.textContent.length<900)txt+=' '+nx.textContent.replace(/\s+/g,' ').trim()}
   out.push({p:p,el:blk,head:head||(S.querySelector('h2')||{}).textContent||p.t,txt:txt})});
  $$('p,a[href]',S).forEach(function(b){if(b.closest('.kp-c,details,li,.kpg-sr'))return;var txt=b.textContent.replace(/\s+/g,' ').trim();if(!txt||txt.length>500)return;var hh=null,e=b;while(e&&e!==S&&!hh){var q=e.previousElementSibling;while(q&&!hh){if(/^H[234]$/.test(q.tagName))hh=q;else{var inner=q.querySelector&&q.querySelector('h2,h3,h4');if(inner)hh=inner}q=q.previousElementSibling}e=e.parentElement}
   out.push({p:p,el:b,head:((hh||S.querySelector('h2')||{}).textContent||p.t).replace(/\s+/g,' ').trim(),txt:txt,low:1})})})});return out}
function sSnip(t,terms){t=String(t);var lt=t.toLowerCase(),i=-1;terms.some(function(w){i=lt.indexOf(w);return i>=0});var a=Math.max(0,i-30),r=(a?'…':'')+t.slice(a,a+110)+(t.length>a+110?'…':'');var h=esc(r);terms.forEach(function(w){if(!w)return;var re=new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');h=h.replace(re,function(m){return '<mark>'+m+'</mark>'})});return h}
function sApps(q){var Q=document.getElementById('kcl-q'),F=document.getElementById('kcl-find');if(!Q||!F)return [];Q.value=q;Q.dispatchEvent(new Event('input',{bubbles:true}));var names=[];$$('b',F).forEach(function(b){var e=b,hid=false;while(e&&e!==F){if(e.hidden||(e.style&&e.style.display==='none')){hid=true;break}e=e.parentElement}var n=b.textContent.trim();if(!hid&&n&&names.indexOf(n)<0)names.push(n)});return names}
function sGoEl(p,t){go(p.ids[0]||null);setTimeout(function(){if(!t)return;var d=t.closest('details');if(d)d.open=true;if(t.tagName==='DETAILS')t.open=true;window.scrollTo({top:Math.max(0,topOf(t)),behavior:'auto'});t.classList.add('kpg-hit');setTimeout(function(){t.classList.remove('kpg-hit')},2600)},520)}
var SR=null;
function sClose(){if(!SR)return;SR.remove();SR=null;LOCK.off()}
function sOpen(q){q=String(q||'').trim();if(!SR){SR=el('div','kpg-sr');SR.setAttribute('role','dialog');SR.setAttribute('aria-label','사이트 검색');SR.innerHTML='<div class="kpg-srbox"><div class="kpg-srtop"><input type="search" class="kpg-srq" aria-label="사이트 검색" placeholder="궁금한 낱말 (예: 가격, 강사양성, 강의실, 자막)"><button type="button" class="kpg-srx" aria-label="닫기">닫기</button></div><div class="kpg-srlist"></div></div>';document.body.appendChild(SR);
  SR.addEventListener('click',function(e){if(e.target===SR)sClose()});$('.kpg-srx',SR).onclick=sClose;var qi=$('.kpg-srq',SR);qi.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();sDraw(qi.value)}if(e.key==='Escape')sClose()});
  var tm;qi.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){sDraw(qi.value)},250)});LOCK.on([$('.kpg-srlist',SR),$('.kpg-srbox',SR)])}
 $('.kpg-srq',SR).value=q;sDraw(q);setTimeout(function(){try{$('.kpg-srq',SR).focus()}catch(e){}},50)}
function sDraw(q){var L=$('.kpg-srlist',SR);if(!L)return;var terms=sTerms(q);if(!terms.length){L.innerHTML=sEmpty('');sBind(L);return}
 var menus=PAGES.filter(function(p){return p.k!=='home'}).map(function(p){var sc=sAny(p.t+' '+(SKEY[p.k]||''),terms)*2+(sHas(p.t,terms)?5:0);return {p:p,sc:sc}}).filter(function(x){return x.sc>0}).sort(function(a,b){return b.sc-a.sc}).slice(0,4);
 var blocks=sBlocks().map(function(b){var sc=(sHas(b.txt,terms)?3:0)+sAny(b.head,terms)*2+sAny(b.txt,terms)-(b.low?1:0);return {b:b,sc:sc,all:sHas(b.txt+' '+b.head,terms)}}).filter(function(x){return x.all||(terms.length>1&&x.sc>=terms.length+1)}).sort(function(a,b){return b.sc-a.sc||a.b.txt.length-b.b.txt.length});
 var seen=[],bl=[];blocks.forEach(function(x){if(bl.length>=8)return;var hk=x.b.p.k+'|'+x.b.head;if(seen.some(function(s){return s.contains(x.b.el)||x.b.el.contains(s)})||seen.__h&&seen.__h[hk])return;seen.__h=seen.__h||{};seen.__h[hk]=1;seen.push(x.b.el);bl.push(x)});
 var apps=sApps(q);var h='<p class="kpg-srh">"'+esc(q)+'" 찾은 결과</p>';
 if(menus.length)h+='<div class="kpg-srg"><p class="kpg-srt">바로 가기</p>'+menus.map(function(m){return '<button type="button" class="kpg-srm" data-sk="'+m.p.k+'">'+esc(m.p.t)+' 화면 →</button>'}).join('')+'</div>';
 if(/사용|튜토|도움|처음|방법/.test(q))h+='<div class="kpg-srg"><button type="button" class="kpg-srm" data-tour="1">처음 사용 안내 다시 보기 →</button></div>';
 if(bl.length)h+='<div class="kpg-srg"><p class="kpg-srt">안내 내용</p>'+bl.map(function(x,i){return '<button type="button" class="kpg-sri" data-i="'+i+'"><span class="kpg-srp">'+esc(x.b.p.t)+'</span><b>'+esc(String(x.b.head).slice(0,60))+'</b><span class="kpg-srs">'+sSnip(x.b.txt,terms)+'</span></button>'}).join('')+'</div>';
 if(apps.length)h+='<div class="kpg-srg"><p class="kpg-srt">웹앱 '+apps.length+'개</p><p class="kpg-sra">'+apps.slice(0,6).map(esc).join(' · ')+(apps.length>6?' 외':'')+'</p><button type="button" class="kpg-srm" data-apps="1">웹앱 검색 결과 보기 →</button></div>';
 if(!menus.length&&!bl.length&&!apps.length)h=sEmpty(q);else h+='<p class="kpg-srf">찾는 내용이 없으면 <button type="button" class="kpg-srl" data-sk="contact">문의</button>로 물어보세요.</p>';
 L.innerHTML=h;L.__bl=bl;sBind(L)}
function sEmpty(q){return (q?'<p class="kpg-srh">"'+esc(q)+'"에 맞는 내용을 찾지 못했어요.</p>':'')+'<p class="kpg-srt">이런 낱말로 찾아보세요</p><div class="kpg-srchips">'+['이용 안내','가격','결제','강사양성','강의실','수업 코드','권역','환불','문의','블로그'].map(function(w){return '<button type="button" class="kpg-chip" data-q="'+esc(w)+'">'+esc(w)+'</button>'}).join('')+'</div><p class="kpg-srf">그래도 없으면 <button type="button" class="kpg-srl" data-sk="contact">문의</button>로 물어보세요.</p>'}
function sBind(L){$$('[data-sk]',L).forEach(function(b){b.onclick=function(){var p=PAGES.filter(function(x){return x.k===b.getAttribute('data-sk')})[0];sClose();if(p)go(p.ids[0]||null)}});
 $$('[data-i]',L).forEach(function(b){b.onclick=function(){var x=L.__bl[+b.getAttribute('data-i')];sClose();if(x)sGoEl(x.b.p,x.b.el)}});
 $$('[data-apps]',L).forEach(function(b){b.onclick=function(){sClose();show('apps');appsTab('kcl-find');try{history.pushState({kpg:'kcl-find'},'','#kcl-find')}catch(x){}setTimeout(function(){var F=document.getElementById('kcl-find');if(F)window.scrollTo({top:Math.max(0,topOf(F)),behavior:'auto'})},80)}});
 $$('[data-tour]',L).forEach(function(b){b.onclick=function(){sClose();go(null);setTimeout(function(){TOUR.run('hub-home-v2',TOURS.home,true)},700)}});
 $$('[data-q]',L).forEach(function(b){b.onclick=function(){var qi=$('.kpg-srq',SR);qi.value=b.getAttribute('data-q');sDraw(qi.value)}})}
function hookSearch(){$$('input[aria-label="웹앱 검색"]').forEach(function(i){if(KH.contains(i)||i.__kpg)return;i.__kpg=1;i.placeholder='사이트 검색 (예: 가격, 강사양성, 자막)';i.setAttribute('aria-label','웹앱 검색');i.title='웹앱과 사이트 안내를 함께 찾습니다'})}
window.addEventListener('keydown',function(e){var i=e.target;if(e.key!=='Enter'||!i||i.tagName!=='INPUT'||i.getAttribute('aria-label')!=='웹앱 검색'||KH.contains(i))return;e.preventDefault();e.stopImmediatePropagation();var q=i.value;try{i.blur()}catch(x){}var m=$('#mobile_slide_menu_wrap .slide-close');if(m&&i.closest('#mobile_slide_menu_wrap'))try{m.click()}catch(x){}sOpen(q)},true);
window.addEventListener('keydown',function(e){if(e.key==='Escape'&&SR)sClose()});

/* ---------- 2. 메뉴 띠 ---------- */
NAV=el('nav','kpg-nav');NAV.setAttribute('aria-label','KCL 허브 메뉴');
NAV.innerHTML='<div class="kpg-navin">'+PAGES.map(function(p){var first=p.ids[0];return '<a href="'+(first?'/?kpg='+p.k:'/')+'" data-k="'+p.k+'">'+esc(p.t)+'</a>'}).join('')+'</div>';
$$('a',NAV).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();if(e.__kpgDone)return;var k=a.getAttribute('data-k');var p=PAGES.filter(function(x){return x.k===k})[0];go(p.ids[0]||null)})});

/* ---------- 3. 홈: 5초 슬라이드 + 대상 고르기 ---------- */
var SL=[
 {img:'ad908201b25c1.jpg',ey:'재난·위기소통 웹앱과 교육',t:'재난 현장의 첫 보고,<br>브리핑까지 연습하세요',x:'초동보고 연습부터 시민 안전교육까지, 웹앱과 교육을 한곳에서 만납니다.',go:'kcl-apps',more:'웹앱 보기'},
 {img:'bf85bd90647cd.jpg',ey:'수업용 · 공공 일반 / 소방 과정',t:'조별 상황실습 게임으로<br>수업을 엽니다',x:'진행자가 수업을 열면 교육생은 입장 QR로 들어와 조별로 대응을 겨룹니다.',go:'kcl-class',more:'수업 열기·참여'},
 {img:'6c24b74b0c48c.jpg',ey:'시민·학생·대원',t:'무료 체험 앱 7개,<br>가입하면 바로 씁니다',x:'재난소통 영웅, 생활안전 상황판(52주) 같은 체험 앱을 무료로 열어 봅니다.',go:'kcl-free',more:'체험 앱 보기'},
 {img:'a438a5f2cd527.jpg',ey:'강사·이용 기관 담당자',t:'강사 코드 한 번으로<br>대표 앱 6개',x:'현장 소통 실습실, 현장 브리핑 실습, AI 지시문 스튜디오 등 기능 15가지를 씁니다.',go:'kcl-instr',more:'강사 코드로 열기'},
 {img:'9be422afc2d91.jpg',ey:'강사양성 과정',t:'16시간 과정으로<br>재난소통 강사가 됩니다',x:'온라인 실시간 12시간과 대면 실습 4시간. 수료하면 수료증과 1년 강사 코드를 받습니다.',go:'kcl-trainer',more:'강사양성 보기'},
 {img:'b32553d747496.jpg',ey:'기관 맞춤 교육',t:'우리 기관의 상황으로<br>함께 연습하세요',x:'교육 대상과 인원, 훈련할 상황을 정해 주시면 과정 설계를 도와드립니다.',go:'kcl-teamedu',more:'맞춤 교육 보기'},
 {img:'21db430b2d15d.jpg',ey:'전국 7개 권역 운영본부',t:'우리 권역 교육 일정을<br>한눈에 봅니다',x:'권역을 고르면 그 권역 본부의 기수와 개설 과목, 교육 일정이 나옵니다.',go:'kcl-region',more:'권역 본부 보기'}
];
HOME=el('div','kpg-home');
var sh='<section class="kpg-slider" aria-roledescription="carousel" aria-label="KCL 허브 주요 내용"><div class="kpg-track">'+
 SL.map(function(s,i){return '<div class="kpg-slide'+(i?'':' on')+'" role="group" aria-roledescription="slide" aria-label="'+(i+1)+' / '+SL.length+'" data-i="'+i+'"'+(i?' aria-hidden="true"':'')+'>'+
  '<img src="'+CDN+s.img+'" alt="" loading="'+(i?'lazy':'eager')+'"><div class="kpg-shade"></div>'+
  '<div class="kpg-cap"><span class="kpg-ey">'+s.ey+'</span><h2>'+s.t+'</h2><p>'+esc(s.x)+'</p><span class="kpg-cta">'+esc(s.more)+' →</span></div></div>'}).join('')+
 '</div><button type="button" class="kpg-arr prev" aria-label="이전 슬라이드">‹</button><button type="button" class="kpg-arr next" aria-label="다음 슬라이드">›</button>'+
 '<div class="kpg-ctl"><div class="kpg-dots">'+SL.map(function(s,i){return '<button type="button" aria-label="'+(i+1)+'번째 슬라이드"'+(i?'':' aria-current="true"')+'></button>'}).join('')+'</div><button type="button" class="kpg-pause" aria-label="슬라이드 멈춤">❚❚</button></div></section>';
var AUD=[
 {k:'learn',t:'수업에 참여한 교육생',x:'강사에게 받은 교육 코드(E)로 그 수업의 앱만 엽니다.',go:'kcl-learn',b:'교육 코드 넣기'},
 {k:'free',t:'시민·학생·대원',x:'무료 회원가입 후 체험 앱 7개를 바로 씁니다.',go:'kcl-free',b:'체험 앱 보기'},
 {k:'instr',t:'강사·이용 기관 담당자',x:'강사 코드(T)나 이용 코드(M)를 한 번 넣고 대표 앱 6개를 씁니다.',go:'kcl-instr',b:'강사 코드로 시작'},
 {k:'org',t:'기관·기업 담당자',x:'기관 교육, 맞춤 과정, 견적을 문의합니다.',go:'kcl-course',b:'교육·견적 보기'}
];
sh+='<section class="kpg-aud band"><div class="wrap"><span class="eyebrow">어디서 시작할까요</span><h2>나에게 맞는 길을 고르세요</h2><p class="lead">고른 길에 필요한 웹앱과 안내만 보여 드립니다.</p><div class="kpg-audg">'+
 AUD.map(function(a){return '<a class="kpg-audc" href="#'+a.go+'" data-aud="'+a.k+'"><b>'+esc(a.t)+'</b><span>'+esc(a.x)+'</span><em>'+esc(a.b)+' →</em></a>'}).join('')+
 '</div></div></section>';
HOME.innerHTML=sh;
$$('.kpg-audc',HOME).forEach(function(a){a.addEventListener('click',function(){ls('kclAud',a.getAttribute('data-aud'))},true)});
SLIDER=$('.kpg-slider',HOME);
var si=0,timer=null,paused=false,hover=false;
function slideTo(n){var ss2=$$('.kpg-slide',SLIDER),ds=$$('.kpg-dots button',SLIDER);si=(n+ss2.length)%ss2.length;ss2.forEach(function(s,i){s.classList.toggle('on',i===si);if(i===si)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true')});ds.forEach(function(d,i){if(i===si)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}
function slideStart(){slideStop();if(paused)return;timer=setInterval(function(){if(!hover&&!document.hidden&&!$('.kpg-pop.on')&&!$('.kt-box'))slideTo(si+1)},5000)}
function slideStop(){if(timer){clearInterval(timer);timer=null}}
$('.prev',SLIDER).addEventListener('click',function(e){e.stopPropagation();slideTo(si-1);slideStart()});
$('.next',SLIDER).addEventListener('click',function(e){e.stopPropagation();slideTo(si+1);slideStart()});
$$('.kpg-dots button',SLIDER).forEach(function(d,i){d.addEventListener('click',function(e){e.stopPropagation();slideTo(i);slideStart()})});
var pb=$('.kpg-pause',SLIDER);pb.addEventListener('click',function(e){e.stopPropagation();paused=!paused;pb.textContent=paused?'▶':'❚❚';pb.setAttribute('aria-label',paused?'슬라이드 다시 넘기기':'슬라이드 멈춤');if(paused)slideStop();else slideStart()});
SLIDER.addEventListener('mouseenter',function(){hover=true});SLIDER.addEventListener('mouseleave',function(){hover=false});
SLIDER.addEventListener('focusin',function(){hover=true});SLIDER.addEventListener('focusout',function(){hover=false});
var tx=null;SLIDER.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
SLIDER.addEventListener('touchend',function(e){if(tx==null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>45){SLIDER.__swiped=Date.now();slideTo(si+(d<0?1:-1));slideStart()}},{passive:true});
$$('.kpg-slide',SLIDER).forEach(function(s){s.setAttribute('tabindex','0');function open(){if(SLIDER.__swiped&&Date.now()-SLIDER.__swiped<400)return;slidePop(SL[+s.getAttribute('data-i')])}s.addEventListener('click',open);s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});

/* 슬라이드를 누르면 뜨는 가입 유도 팝업 (로그인한 회원은 그 화면으로 바로) */
var POP=el('div','kpg-pop');POP.setAttribute('role','dialog');POP.setAttribute('aria-modal','true');POP.setAttribute('aria-labelledby','kpgPopT');
POP.innerHTML='<div class="kpg-popc"><button type="button" class="kpg-x" aria-label="닫기">×</button><span class="kpg-popey"></span><h3 id="kpgPopT"></h3><p class="kpg-popx"></p>'+
 '<ul><li>재난소통 체험 앱 7개 무료</li><li>강사 등록과 강사 코드 신청</li><li>교육 신청과 강의 이력·경력증명서 (강사)</li></ul>'+
 '<a class="kpg-pb p" href="'+JOIN+'">무료 회원가입</a><a class="kpg-pb" href="'+LOGIN+'">이미 회원이에요, 로그인</a><button type="button" class="kpg-pl"></button></div>';
var popGo=null,popBack=null;
function popClose(){POP.classList.remove('on');if(popBack)try{popBack.focus()}catch(e){}}
function slidePop(s){
 if(!isGuest()){go(s.go);return}
 popGo=s.go;popBack=document.activeElement;
 $('.kpg-popey',POP).textContent=s.ey;$('#kpgPopT',POP).innerHTML='KCL 회원으로 함께해 주세요';
 $('.kpg-popx',POP).textContent=s.t.replace(/<br>/g,' ')+' — 가입은 무료이고, 로그인하면 아래를 바로 쓸 수 있어요.';
 $('.kpg-pl',POP).textContent=s.more+'만 먼저 볼게요';
 POP.classList.add('on');setTimeout(function(){try{$('.kpg-pb.p',POP).focus()}catch(e){}},30);
}
$('.kpg-x',POP).addEventListener('click',popClose);
$('.kpg-pl',POP).addEventListener('click',function(){popClose();if(popGo)go(popGo)});
POP.addEventListener('click',function(e){if(e.target===POP)popClose()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&POP.classList.contains('on'))popClose()});

/* ---------- 4. 웹앱 화면: 대상별 탭 ---------- */
var TABS=[['kcl-free','회원 체험 (무료)'],['kcl-cls','수업 코드 (교육생)'],['kcl-org','강사 코드 (강사·기관)'],['kcl-biz','기관·기업 문의'],['kcl-find','검색으로 찾기']];
var ATAB=null,TABBAR=null;
function appsTab(id){
 var A=document.getElementById('kcl-apps');if(!A)return;
 if(!TABBAR){TABBAR=el('div','kpg-tabs');TABBAR.setAttribute('role','tablist');TABBAR.setAttribute('aria-label','대상별 웹앱');
  TABBAR.innerHTML=TABS.map(function(t){return '<button type="button" role="tab" data-t="'+t[0]+'">'+esc(t[1])+'</button>'}).join('');
  var anchor=$('.kcl-cr',A)||$('.lead',A);var w=$('.wrap',A)||A;if(anchor&&anchor.parentElement===w)w.insertBefore(TABBAR,anchor.nextSibling);else w.insertBefore(TABBAR,$('#kcl-cls',A));
  $$('button',TABBAR).forEach(function(b){b.addEventListener('click',function(){appsTab(b.getAttribute('data-t'));var t=b.getAttribute('data-t');try{history.replaceState({kpg:t},'','#'+t)}catch(e){}})});}
 if(!id){var aud=ls('kclAud');id=ATAB||({learn:'kcl-cls',free:'kcl-free',instr:'kcl-org',org:'kcl-biz'})[aud]||'kcl-free'}
 ATAB=id;
 ['kcl-cls','kcl-free','kcl-org','kcl-biz'].forEach(function(g){var e=document.getElementById(g);if(e)e.style.display=(g===id)?'':'none'});
 var F=document.getElementById('kcl-find');if(F)F.style.display=id==='kcl-find'?'':'none';
 $$('button',TABBAR).forEach(function(b){var on=b.getAttribute('data-t')===id;b.setAttribute('aria-selected',on?'true':'false');b.classList.toggle('on',on)});
}

/* ---------- 5. 강사 코드 한 번 입력 ---------- */
var IC=$('#icForm'),ICAPPS=$('#icApps'),ICLIST=$('#icList'),ICMSG=$('#icMsg');
var SES=null;try{SES=JSON.parse(ss('kclInstr')||'null')}catch(e){}
var pend=null,auto=false,TK_OFF=false;
var LSES=null;try{LSES=JSON.parse(ss('kclLearn')||'null')}catch(e){}
function code(){return SES&&SES.c||''}
function kind(){return SES&&SES.k||''}
/* 앱으로 넘어갈 때 붙이는 1회용 입장권(10분). 앱이 입장권을 받으면 코드를 다시 묻지 않습니다. */
var TK={i:{t:null,busy:false},l:{t:null,busy:false}};
function tkCode(w){return w==='l'?(LSES&&LSES.c||''):code()}
function getTicket(w){
 w=w||'i';var o=TK[w],c=tkCode(w);if(TK_OFF||o.busy||!c)return;o.busy=true;
 post({action:'ic_ticket',code:c}).then(function(j){o.busy=false;if(j&&j.ok&&j.ticket){o.t={t:j.ticket,u:Date.now()+Math.max(60,(+j.ttl||600)-60)*1000}}else if(j&&/action|unknown|unsupported/.test(String(j.error||'')))TK_OFF=true}).catch(function(){o.busy=false});
}
function ticketFor(href,w){
 var o=TK[w];if(!o.t||o.t.u<Date.now()){o.t=null;getTicket(w);return href}
 var t=o.t.t;o.t=null;setTimeout(function(){getTicket(w)},300);
 return href.replace(/#.*$/,'')+'#kclt='+encodeURIComponent(t);
}
var BOARD=/^https:\/\/kcl-fire-command\.safellee\.chatgpt\.site\/board/;
document.addEventListener('click',function(ev){
 var a=ev.target&&ev.target.closest?ev.target.closest('a[href]'):null;if(!a)return;
 var h=a.getAttribute('href')||'',w='';
 if(a.closest('#lcList')&&tkCode('l')&&(APPDOM.test(h)||BOARD.test(h)))w='l';
 else if(code()&&(APPDOM.test(h)||(BOARD.test(h)&&kind()==='T')))w='i';
 else if(tkCode('l')&&BOARD.test(h))w='l';
 if(w)a.setAttribute('href',ticketFor(h,w));
},true);
/* 교육생 교육 코드(E)도 한 번만: 같은 창에서는 다시 넣지 않게 */
var LC=$('#lcForm'),LCAPPS=$('#lcApps'),lpend=null,lauto=false;
function lcOk(){return LCAPPS&&!LCAPPS.hidden&&$$('a[href]',$('#lcList')||LCAPPS).length>0}
if(LC){
 LC.addEventListener('submit',function(){var v=String((LC.code||{}).value||'').replace(/[\s-]/g,'').toUpperCase();if(/^E[A-Z0-9]{7}$/.test(v))lpend=v},true);
 if(LCAPPS)new MutationObserver(function(){if(lpend&&lcOk()){LSES={c:lpend,at:Date.now()};ss('kclLearn',JSON.stringify(LSES));lpend=null;lauto=false;getTicket('l')}}).observe(LCAPPS,{attributes:true,childList:true,subtree:true});
 var LCMSG=$('#lcMsg');if(LCMSG)new MutationObserver(function(){var t=(LCMSG.textContent||'').trim();if(t&&lpend&&lauto&&!/중입니다|확인하고|잠시|…/.test(t)&&!lcOk()){ss('kclLearn',null);LSES=null;lpend=null;lauto=false}}).observe(LCMSG,{childList:true,characterData:true,subtree:true});
}
function lcAuto(){if(!LC||!LSES||!LSES.c)return;if(Date.now()-(+LSES.at||0)>12*3600e3){ss('kclLearn',null);LSES=null;return}if(lcOk()){getTicket('l');return}var i=LC.code;if(!i)return;i.value=LSES.c;lpend=LSES.c;lauto=true;try{LC.requestSubmit?LC.requestSubmit():$('button[type=submit]',LC).click()}catch(e){}}
function appsList(){return ICLIST?$$('a[href]',ICLIST).map(function(a){return {n:(($('b',a)||a).textContent||'').trim(),u:a.getAttribute('href')}}):[]}
function norm(s){return String(s||'').replace(/[\s·()（）\-]/g,'')}
function findApp(name){var n=norm(name),L=appsList();for(var i=0;i<L.length;i++){var m=norm(L[i].n);if(m&&(m===n||m.indexOf(n)>=0||n.indexOf(m)>=0))return L[i]}return null}
function okNow(){return ICAPPS&&!ICAPPS.hidden&&appsList().length>0}
var STAT=null;
function paint(){
 var on=!!code()&&okNow();
 KH.classList.toggle('kpg-instr-on',on);KH.classList.toggle('kpg-instr-t',on&&kind()==='T');
 if(!STAT&&IC){STAT=el('div','kpg-stat');IC.parentElement.insertBefore(STAT,IC)}
 if(STAT){STAT.style.display=on?'':'none';if(on){var head=($('#icHead')||{}).textContent||'';STAT.innerHTML='<b>✓ '+(kind()==='M'?'이용 코드':'강사 코드')+'로 열려 있어요</b><span>'+esc(head)+'</span><span class="s">이 창을 닫기 전까지 코드를 다시 넣지 않아도 됩니다.</span><button type="button" class="kbtn">코드 지우기</button>';$('button',STAT).onclick=signOut}}
 if(on){
  if(kind()==='T'){
   fill('#teiLogin',true);fill('#lhLogin',true);
   var cr=$('#crForm [name=code]');if(cr&&!cr.value)cr.value=code();
  }
  $$('#kcl-org .card').forEach(function(c){var h=$('h4',c),a=$('a.open',c);if(!h||!a)return;var ap=findApp(h.textContent);if(ap){a.setAttribute('href',ap.u);a.setAttribute('target','_blank');a.setAttribute('rel','noopener');a.textContent='바로 열기 →';a.__kpgApp=1}});
  getTicket('i');
 }
}
function fill(sel,submit){var f=$(sel);if(!f||f.__kpg)return;var i=$('[name=code]',f);if(!i)return;i.value=code();f.__kpg=1;f.classList.add('kpg-auto');if(submit)try{f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}catch(e){}}
function signOut(){ss('kclInstr',null);ss('kclMemberCode',null);SES=null;TK.i.t=null;location.hash='kcl-instr';location.reload()}
if(IC){
 IC.addEventListener('submit',function(){var v=String((IC.code||{}).value||'').replace(/[\s-]/g,'').toUpperCase();if(/^[TM][A-Z0-9]{11}$/.test(v))pend=v},true);
 var mo=new MutationObserver(function(){
  if(pend&&okNow()){SES={c:pend,k:pend.charAt(0),at:Date.now()};ss('kclInstr',JSON.stringify(SES));pend=null;auto=false;paint();resolveWait(true)}
  else if(okNow()&&code())paint();
 });
 if(ICAPPS)mo.observe(ICAPPS,{attributes:true,childList:true,subtree:true});
 if(ICMSG)new MutationObserver(function(){var t=(ICMSG.textContent||'').trim();if(t&&pend&&!/중입니다|중이에요|확인하고|잠시|…|\.\.\./.test(t)&&!okNow()){if(auto){ss('kclInstr',null);SES=null}pend=null;auto=false;resolveWait(false,t)}}).observe(ICMSG,{childList:true,characterData:true,subtree:true});
}
/* 창을 새로 열어도(같은 탭) 다시 넣지 않게 */
function autoLogin(){if(!IC||!code()||isGuest())return;if(okNow()){paint();return}var i=IC.code;if(!i)return;i.value=code();pend=code();auto=true;try{IC.requestSubmit?IC.requestSubmit():$('button[type=submit]',IC).click()}catch(e){}}
/* '수업 열기' 강사 코드 창: 열려 있는 강사 코드를 미리 채움 */
new MutationObserver(function(ms){if(kind()!=='T')return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;$$('input',n).concat(n.tagName==='INPUT'?[n]:[]).forEach(function(i){var ph=(i.placeholder||'')+(i.getAttribute('aria-label')||'');if(!i.value&&/강사\s*코드|T로 시작/.test(ph)&&!$('#kcl-instr').contains(i))i.value=code()})})})}).observe(document.body,{childList:true,subtree:true});

/* 강사 앱 카드: 코드가 없으면 그 자리에서 한 번만 묻기 */
var CM=el('div','kpg-pop kpg-code');CM.setAttribute('role','dialog');CM.setAttribute('aria-modal','true');CM.setAttribute('aria-labelledby','kpgCodeT');
CM.innerHTML='<div class="kpg-popc"><button type="button" class="kpg-x" aria-label="닫기">×</button><span class="kpg-popey">강사 코드 · 이용 코드</span><h3 id="kpgCodeT"></h3><div class="kpg-cbody"></div></div>';
var waitCb=null;function resolveWait(ok,msg){if(waitCb){var f=waitCb;waitCb=null;f(ok,msg)}}
function codeAsk(name){
 var body=$('.kpg-cbody',CM);$('#kpgCodeT',CM).textContent=name+' 열기';
 if(isGuest()){body.innerHTML='<p>강사용 앱은 로그인한 회원이 강사 코드(T)나 이용 코드(M)로 엽니다. 무료 회원가입 후 로그인해 주세요.</p><a class="kpg-pb p" href="'+JOIN+'">무료 회원가입</a><a class="kpg-pb" href="'+LOGIN+'">로그인</a>';CM.classList.add('on');return}
 body.innerHTML='<p>코드를 한 번만 넣으면 이 창을 닫기 전까지 강사용 앱과 강의 이력·교육 코드 발급을 다시 묻지 않고 씁니다.</p><form class="kpg-cf"><input name="c" maxlength="16" autocomplete="off" placeholder="강사 코드(T) 또는 이용 코드(M) 12자리" aria-label="강사 코드 또는 이용 코드"><button class="kpg-pb p" type="submit">확인</button></form><p class="kpg-cm" role="status"></p><p class="s">코드가 없으면 <a href="#kcl-instr">강사 코드 신청</a>에서 신청합니다.</p>';
 CM.classList.add('on');var f=$('form',body),m=$('.kpg-cm',body);setTimeout(function(){try{f.c.focus()}catch(e){}},30);
 f.addEventListener('submit',function(e){e.preventDefault();var v=String(f.c.value||'').replace(/[\s-]/g,'').toUpperCase();if(!/^[TM][A-Z0-9]{11}$/.test(v)){m.textContent='T 또는 M으로 시작하는 12자리 코드를 넣어 주세요.';return}
  m.textContent='확인하고 있어요…';IC.code.value=v;
  waitCb=function(ok,msg){if(!ok){m.textContent=msg||'코드를 확인하지 못했어요. 다시 넣어 주세요.';return}
   var ap=findApp(name);body.innerHTML='<p><b>✓ 코드가 확인됐어요.</b> 이제 강사용 앱을 코드 없이 엽니다.</p>'+(ap?'<a class="kpg-pb p" target="_blank" rel="noopener" href="'+esc(ap.u)+'">'+esc(name)+' 열기 →</a>':'')+'<button type="button" class="kpg-pb kpg-cl">닫기</button>';$('.kpg-cl',body).onclick=function(){CM.classList.remove('on')};var oa=$('a.kpg-pb',body);if(oa)oa.addEventListener('click',function(){setTimeout(function(){CM.classList.remove('on')},200)})};
  pend=v;try{IC.requestSubmit?IC.requestSubmit():$('button[type=submit]',IC).click()}catch(x){}
  setTimeout(function(){if(waitCb){resolveWait(false,'응답이 늦어요. 잠시 뒤 다시 눌러 주세요.')}},20000);
 });
}
$('.kpg-x',CM).addEventListener('click',function(){CM.classList.remove('on')});
CM.addEventListener('click',function(e){if(e.target===CM)CM.classList.remove('on');var a=e.target.closest&&e.target.closest('a[href^="#"]');if(a)CM.classList.remove('on')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')CM.classList.remove('on')});
document.addEventListener('click',function(ev){
 var a=ev.target&&ev.target.closest?ev.target.closest('#kcl-org a.open'):null;if(!a||a.__kpgApp)return;
 var c=a.closest('.card'),h=c&&$('h4',c);if(!h)return;ev.preventDefault();ev.stopPropagation();codeAsk(h.textContent.trim());
},true);

/* ---------- 6. 처음 사용 안내 (기존 KCLTour 와 같은 모양) ---------- */
var TOUR=(function(){
 var cur=null;
 function vis(e){if(!e)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
 function qv(sel){var L=$$(sel);for(var i=0;i<L.length;i++)if(vis(L[i]))return L[i];return null}
 function close(done){if(!cur)return;['dim','hole','box'].forEach(function(n){cur[n]&&cur[n].remove()});document.removeEventListener('keydown',cur.key);window.removeEventListener('resize',cur.place);window.removeEventListener('scroll',cur.place);cur=null;LOCK.off()}
 function run(key,steps,force){
  try{if(!force&&localStorage.getItem('kclTour:'+key)==='1')return}catch(e){}
  close();steps=steps.filter(function(s){return !s.sel||qv(s.sel)||s.must});if(!steps.length)return;
  var i=0,dim=el('div','kt-dim'),hole=el('div','kt-hole'),box=el('div','kt-box');box.setAttribute('role','dialog');box.setAttribute('aria-live','polite');
  document.body.appendChild(dim);document.body.appendChild(hole);document.body.appendChild(box);
  function mark(){try{localStorage.setItem('kclTour:'+key,'1')}catch(e){}}
  function place(){var s=steps[i],t=s.sel&&qv(s.sel);if(t&&vis(t)){var r=t.getBoundingClientRect();hole.style.display='';dim.style.background='transparent';hole.style.left=(r.left-6)+'px';hole.style.top=(r.top-6)+'px';hole.style.width=(r.width+12)+'px';hole.style.height=(Math.min(r.height,innerHeight*0.6)+12)+'px';var bw=Math.min(340,innerWidth-24),below=r.bottom+14,bh=box.offsetHeight||180;box.style.left=Math.max(12,Math.min(r.left,innerWidth-bw-12))+'px';box.style.top=(below+bh<innerHeight?below:Math.max(12,r.top-bh-14))+'px';box.style.transform=''}else{hole.style.display='none';dim.style.background='';box.style.left='50%';box.style.top='50%';box.style.transform='translate(-50%,-50%)'}}
  function draw(){var s=steps[i];if(s.pre)try{s.pre()}catch(e){}var t=s.sel&&qv(s.sel);if(t&&vis(t)){var r=t.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-40)window.scrollTo({top:Math.max(0,scrollY+r.top-110)})}
   box.innerHTML='<div class="kt-step">처음 사용 안내 '+(i+1)+' / '+steps.length+'</div><div class="kt-dots">'+steps.map(function(x,j){return '<i'+(j===i?' class="on"':'')+'></i>'}).join('')+'</div><p class="kt-t">'+esc(s.title)+'</p><p class="kt-x">'+esc(s.text)+'</p><div class="kt-row"><button type="button" class="kt-skip">안내 건너뛰기</button>'+(i?'<button type="button" class="kt-b kt-pv">이전</button>':'')+'<button type="button" class="kt-b p kt-nx">'+(i<steps.length-1?'다음':'시작하기')+'</button></div>';
   $('.kt-skip',box).onclick=function(){mark();close()};var pv=$('.kt-pv',box);if(pv)pv.onclick=function(){i--;draw()};$('.kt-nx',box).onclick=function(){if(i<steps.length-1){i++;draw()}else{mark();close()}};
   setTimeout(place,60);try{$('.kt-nx',box).focus()}catch(e){}}
  var key2=function(e){if(e.key==='Escape'){mark();close()}};document.addEventListener('keydown',key2);window.addEventListener('resize',place);window.addEventListener('scroll',place,{passive:true});LOCK.on([box]);/* 안내 중에는 배경이 움직이지 않게(대표님 12-31) */
  cur={dim:dim,hole:hole,box:box,key:key2,place:place};draw();
 }
 return {run:run};
})();
function navTo(k){return function(){if(!NAV)return;var a=$('a[data-k="'+k+'"]',NAV),ni=$('.kpg-navin',NAV);if(a&&ni)ni.scrollLeft=Math.max(0,a.offsetLeft-40)}}
var TOURS={
 home:[
  {sel:'.kpg-slider',title:'KCL 허브에 오신 걸 환영해요',text:'KCL 허브는 재난·위기소통을 연습하는 웹앱과 교육을 한곳에 모은 사이트입니다. 맨 위 슬라이드는 주요 내용을 5초마다 넘겨 보여 주고, 누르면 자세한 안내로 이어집니다. 아래 점이나 멈춤 버튼으로 직접 넘길 수도 있습니다.'},
  {sel:'.kpg-audg',title:'나에게 맞는 길 고르기',text:'교육생, 시민·학생·대원, 강사·이용 기관 담당자, 기관·기업 담당자 가운데 내 경우에 맞는 카드를 누르면 필요한 화면으로 바로 갑니다.'},
  {sel:'.kpg-nav',pre:navTo('home'),title:'위쪽 메뉴 띠',text:'화면을 내려도 늘 위에 붙어 있습니다. 메뉴를 누르면 그 내용만 한 페이지로 열리고, 옆으로 밀면 나머지 메뉴가 보입니다. 이제 메뉴를 하나씩 소개합니다.'},
  {sel:'.kpg-nav a[data-k="guide"]',pre:navTo('guide'),title:'이용 안내',text:'처음이라면 여기부터 보세요. 사이트 쓰는 순서 5단계, 코드 종류(교육 코드 E, 조 코드, 강사 코드 T, 이용 코드 M)와 넣는 곳, 기관·강사·회원별 이용 방식을 설명합니다.'},
  {sel:'.kpg-nav a[data-k="apps"]',pre:navTo('apps'),title:'웹앱',text:'사이트의 모든 웹앱을 대상별 탭으로 나눠 보여 줍니다. 회원은 체험 앱 7개를 무료로 쓰고, 강사 코드나 이용 코드가 있으면 강사용 대표 앱 6개를 씁니다. 앱은 새 창에서 열립니다.'},
  {sel:'.kpg-nav a[data-k="class"]',pre:navTo('class'),title:'수업·강사 코드',text:'진행자는 수업을 열어 조 코드와 입장 QR을 만들고, 교육생은 강사에게 받은 교육 코드로 그 수업의 앱을 엽니다. 강사 코드는 여기에서 한 번만 넣으면 창을 닫기 전까지 다시 묻지 않습니다.'},
  {sel:'.kpg-nav a[data-k="course"]',pre:navTo('course'),title:'교육·강사양성',text:'기관 교육 패키지와 강사양성 과정(16시간)의 내용, 수료 기준, 신청 방법을 봅니다.'},
  {sel:'.kpg-nav a[data-k="room"]',pre:navTo('room'),title:'나의 강의실',text:'신청해 승인받은 교육 과정을 듣는 곳입니다. 로그인한 뒤 입장 확인 메일을 받아 링크를 열면 강의실로 들어갑니다.'},
  {sel:'.kpg-nav a[data-k="region"]',pre:navTo('region'),title:'권역 본부',text:'전국 7개 권역 운영본부를 안내합니다. 우리 권역을 고르면 그 본부가 운영하는 교육 일정을 보고 신청할 수 있습니다.'},
  {sel:'.kpg-nav a[data-k="price"]',pre:navTo('price'),title:'가격 안내',text:'기관, 강사, 맞춤 제작, 개인 회원별 가격을 봅니다. 칸마다 장단점을 펼쳐 볼 수 있고, 결제할 수 있는 항목은 버튼을 눌러 결제 화면으로 갑니다.'},
  {sel:'.kpg-nav a[data-k="contact"]',pre:navTo('contact'),title:'문의',text:'기관 AI 활용 전략 상담 신청과 교육·견적 문의 양식이 있습니다. 남긴 문의는 담당자가 확인한 뒤 연락드립니다.'},
  {sel:'.kpg-nav a[data-k="links"]',pre:navTo('links'),title:'연계 사이트',text:'KCL 블로그처럼 KCL과 이어진 사이트로 갑니다. 새 창으로 열립니다.'},
  {sel:'#doz_header_wrap',pre:navTo('home'),title:'검색·가입·로그인',text:'맨 위 검색창에 가격, 강사양성, 강의실, 자막처럼 궁금한 낱말을 넣고 Enter를 누르면 웹앱과 사이트 안 안내를 함께 찾아 바로 가게 해 줍니다. 로그인 버튼으로 무료 가입하거나 로그인하고, 로그인한 뒤에는 로그아웃 버튼이 나옵니다.'},
  {sel:'.kpg-help',title:'안내 다시 보기',text:'이 안내는 처음 한 번만 나옵니다. 오른쪽 아래 사용법 버튼을 누르면 지금 보고 있는 화면의 안내를 언제든 다시 봅니다.'}
 ],
 guide:[
  {sel:'#kcl-guide',title:'이용 안내 읽는 법',text:'위에서부터 순서대로 읽으면 가입부터 앱 사용까지 그대로 따라 할 수 있습니다.'},
  {sel:'#kcl-ways',title:'누가, 어떻게 이용하나요',text:'기관, 강사·지역 운영자, 회원 가운데 내 경우에 해당하는 칸만 보면 시작부터 끝까지의 순서가 나옵니다.'}
 ],
 price:[
  {sel:'#kcl-price .kp-c',title:'가격 칸 보는 법',text:'위의 대상 버튼(기관 교육·강사·맞춤 제작·개인 회원)을 눌러 내 경우의 가격만 봅니다. 칸마다 장단점 보기를 누르면 맞는 경우와 생각할 점이 열립니다.'},
  {sel:'#kcl-price .kpg-buy',title:'결제와 견적',text:'결제할 수 있는 항목은 버튼을 누르면 결제 화면으로 갑니다. 협의 항목이나 준비 중인 항목은 견적·결제 문의로 이어집니다.'}
 ],
 apps:[
  {sel:'.kpg-tabs',title:'대상별로 골라 보기',text:'회원 체험, 수업 코드, 강사 코드, 기관·기업 문의 가운데 해당하는 탭만 보면 됩니다. 이름으로 찾으려면 \'검색으로 찾기\'를 누르세요.'},
  {sel:'#kcl-apps .kuse',title:'카드의 사용법',text:'카드마다 \'사용법\'을 펼치면 무엇부터 하면 되는지 나옵니다. 앱은 새 창에서 열리고, 처음 열면 앱 안에서도 사용 안내가 나옵니다.'}
 ],
 'class':[
  {sel:'#kcl-class .gcard',title:'수업 열기·참여',text:'진행자는 \'수업 열기\'로 조 코드와 입장 QR을 만들고, 교육생은 QR이나 조 코드로 들어옵니다.'},
  {sel:'#kcl-learn',title:'교육생은 교육 코드',text:'강사에게 받은 교육 코드(E로 시작)를 넣으면 그 수업의 앱이 열립니다. 12시간 동안 쓸 수 있습니다.'},
  {sel:'#icForm',title:'강사는 코드를 한 번만',text:'강사 코드(T)나 이용 코드(M)를 여기에 한 번 넣으면, 이 창을 닫기 전까지 강사용 앱, 교육 코드 발급, 강의 이력, 경력증명서에서 다시 묻지 않습니다.'}
 ]
};
function pageTour(k){var s=TOURS[k];if(!s)return;setTimeout(function(){if(CUR===k)TOUR.run('hub-'+k+'-v2',s,false)},k==='home'?900:500)}
var HELP=el('button','kpg-help','? 사용법');HELP.type='button';HELP.setAttribute('aria-label','이 화면 사용법 다시 보기');
HELP.addEventListener('click',function(){var s=TOURS[CUR]||TOURS.home;if(!TOURS[CUR]&&CUR!=='home'){TOUR.run('hub-x',[{title:'이 화면 사용법',text:'위쪽 메뉴 띠에서 다른 화면으로 옮겨 갈 수 있습니다. 홈으로 가면 처음 사용 안내를 다시 볼 수 있습니다.'}],true);return}TOUR.run('hub-'+(TOURS[CUR]?CUR:'home')+'-v2',s,true)});


/* ---------- 8. 연계 사이트 화면 ---------- */
var LINKS=[
 {t:'KCL 블로그',d:'재난소통·위기소통 글과 교육 소식을 올리는 네이버 블로그입니다.',u:'https://blog.naver.com/dc_expert',b:'블로그 바로가기'}
];
var LINKSEC=el('section','kpg-links');LINKSEC.id='kcl-links';LINKSEC.setAttribute('aria-labelledby','kpgLinksT');
LINKSEC.innerHTML='<span class="kpg-ey">연계 사이트</span><h2 id="kpgLinksT">KCL과 이어진 사이트</h2><p class="kpg-ld">새 창으로 열립니다.</p><div class="kpg-lgrid">'+
 LINKS.map(function(x){return '<div class="kpg-lc"><strong>'+esc(x.t)+'</strong><p>'+esc(x.d)+'</p><a class="kpg-pb p" href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.b)+' →</a></div>'}).join('')+'</div>';

/* ---------- 9. 로그인한 사람(관리자 포함) 로그아웃 버튼 ---------- */
var LOGOUT='/logout.cm?back_url=Lw%3D%3D';
function clearMine(){['kclInstr','kclLearn','kclMemberCode','kcl_mp'].forEach(function(k){ss(k,null);ls(k,null)})}
function addLogout(){
 if(isGuest())return;
 var vis=$$('a[href*="logout"]').filter(function(a){return a.offsetParent!==null&&!a.classList.contains('kpg-out')});
 if(!$('.kpg-out',NAV)){var na=el('a','kpg-out','로그아웃');na.href=LOGOUT;na.addEventListener('click',clearMine);$('.kpg-navin',NAV).appendChild(na)}
 if(vis.length)return;
 var hw=document.getElementById('doz_header_wrap')||document.body;
 var me=$$('a,button',hw).filter(function(a){return a.offsetParent!==null&&/^\s*내 정보\s*$/.test(a.textContent)})[0];
 if(me&&!$('.kpg-hout')){var b=me.cloneNode(false);b.removeAttribute('id');b.removeAttribute('onclick');if(b.tagName==='A')b.setAttribute('href',LOGOUT);b.className=(me.className||'')+' kpg-hout';b.textContent='로그아웃';
  if(b.tagName!=='A'){b=el('a',(me.className||'')+' kpg-hout','로그아웃');b.href=LOGOUT}
  b.addEventListener('click',clearMine);me.parentNode.insertBefore(b,me.nextSibling)}
}

/* ---------- 10. 가격 안내: 칸을 누르면 결제 화면(상품 페이지)으로 ---------- */
/* idx: 아임웹 상품 번호. 숨김 상품은 열리지 않으니 공개한 상품만 적습니다. 없으면 '견적·결제 문의'로 보냅니다. */
var PRICE={
 '기관 연간 이용권(표준)':[{l:'결제하기 (부가세 포함 13,200,000원)',i:16}],
 '진행자 추가':[{l:'결제하기 (1인 660,000원, 부가세 포함)',i:17}],
 '이용권 1회':[{l:'결제하기 (부가세 포함 330,000원)',i:18}],
 '기간 이용권':[{l:'1개월 결제 (550,000원)',i:19},{l:'3개월 결제 (1,320,000원)',i:20},{l:'6개월 결제 (2,310,000원)',i:21}],
 '강사양성 과정':[{l:'결제하기 (1인 495,000원, 부가세 포함)',i:22}],
 '강사 보수교육':[{l:'결제하기 (1인 198,000원, 부가세 포함)',i:23}],
 '웹앱 회원 월간 이용권(개인)':[{l:'월간 이용권 구매하기',i:24}],
 '웹앱 회원 연간 이용권(개인)':[{l:'연간 이용권 구매하기',i:0}]
};
var ASK={'기관 연간 이용권(라이트)':1,'기관 교육 패키지':1,'맞춤 제작':1};
var ORG=/^(기관|진행자|이용권 1회|기간 이용권)/;
function shopUrl(i){return '/shop_view/?idx='+i}
function hookPrice(){
 (function(){var sec=$('#kcl-price');if(!sec||$('.kpg-prepay',sec))return;var first=$('.kp-c',sec);if(!first)return;var box=el('div','kpg-prepay','<strong>결제 전 꼭 확인해 주세요</strong><ul><li>이용권은 디지털콘텐츠입니다. 이용 코드를 받아 이용을 시작한 뒤에는 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제2항에 따라 청약철회가 제한되며, 이용하지 않은 부분은 철회할 수 있습니다.</li><li>결제 전에 무료 회원 체험 웹앱으로 콘텐츠를 먼저 확인할 수 있습니다.</li><li>콘텐츠의 복제·배포·화면 캡처 공유와 이용 코드 공유는 이용약관 제13조·제14조에 따라 금지되며, 계약 범위를 넘어 쓰면 제8조에 따라 이용이 중지될 수 있습니다.</li></ul><p>취소·환불 기준은 <a href="#kcl-ways">이용 안내</a>와 <a href="/?mode=policy">이용약관 제11조</a>에 있습니다.</p>');var host=first.parentNode;host.parentNode.insertBefore(box,host)})();
 (function(){var W=document.getElementById('kcl-ways')||document.getElementById('kcl-guide');if(!W||$('.kpg-refund',W))return;var box=el('div','kpg-refund','<h3>취소·환불 안내</h3><ul>'+
  '<li><b>개인 이용권:</b> 계약 내용 안내를 받은 날부터 7일 안에 청약을 철회할 수 있습니다. 이용 코드를 받아 이용을 시작한 뒤에는 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제2항에 따라 철회가 제한되며, 이용하지 않은 부분은 철회할 수 있습니다.</li>'+
  '<li><b>맞춤 제작물:</b> 주문에 따라 따로 만드는 제작물은 제작을 시작한 뒤에는 철회가 제한됩니다.</li>'+
  '<li><b>기관 고객:</b> 개별 계약을 따릅니다. 계약에 정함이 없으면 이용 코드 발급 전 해지는 실비를 뺀 전액을, 발급 뒤 해지는 이용한 기간의 대금, 이미 제공한 운영 안내·교육·맞춤 제작의 대가, 남은 대금의 10%(위약금)를 뺀 금액을 돌려드립니다.</li>'+
  '<li><b>연구소 사정:</b> 연구소 사정으로 서비스를 제공하지 못한 부분은 위약금 없이 돌려드립니다.</li>'+
  '<li><b>환불 시기:</b> 환불 사유와 금액이 확정된 날부터 영업일 3일 안(기관 고객은 14일 안)에 결제한 방법이나 기관이 지정한 계좌로 돌려드립니다.</li>'+
  '</ul><p class="kpg-refund-f">자세한 내용은 <a href="/?mode=policy">이용약관 제11조</a>를 따릅니다. 취소·환불 신청은 <a href="#kcl-contact">문의</a>로 남겨 주세요.</p>');W.appendChild(box)})();
 ['kcl-course','kcl-guide','kcl-ways','kcl-class','kcl-region'].forEach(function(id){var S=document.getElementById(id);if(!S||S.__kvat2)return;S.__kvat2=1;var w=document.createTreeWalker(S,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);L.forEach(function(t){var v=t.nodeValue;if(!/(450,000|180,000)원/.test(v))return;t.nodeValue=v.replace(/(450,000|180,000)원(?!\s*\(?\s*부가세)/g,'$1원(부가세 별도)')})});
 (function(){var sec=$('#kcl-price');if(!sec||$('.kpg-cw',sec))return;var first=$('.kp-c',sec);if(!first)return;var box=el('div','kpg-cw','<strong>맞춤형 소통 웹앱 제작 안내</strong><span>기관 연간 이용권 고객과 기업 고객에게는 기본형 맞춤형 소통 웹앱을 만들어 드립니다. 입금이 확인되면 업무 담당자와 연락해 기본 방향을 정한 뒤 제작을 진행합니다. 기업 고객은 견적 문의로 신청해 주세요.</span>');var host=first.parentNode;host.parentNode.insertBefore(box,host)})();
 $$('#kcl-price .kp-c').forEach(function(c){if(c.__kcw)return;var t=(($('.kp-h strong',c)||{}).textContent||'').trim();if(/^기관 연간 이용권/.test(t)){c.__kcw=1;var h=$('.kp-h',c);if(h)h.insertAdjacentElement('afterend',el('div','kpg-cwtag','맞춤형 소통 웹앱 기본형 제작 포함'))}});
 $$('#kcl-price p').forEach(function(p){if(p.__kvat)return;if(/기관 항목은 부가세 별도입니다/.test(p.textContent)){p.__kvat=1;p.innerHTML=p.innerHTML.replace('기관 항목은 부가세 별도입니다','기관 항목과 강사 과정은 부가세 별도입니다')}});
 $$('#kcl-price .kp-c').forEach(function(c){var t=(($('.kp-h strong',c)||{}).textContent||'').trim();var pr=$('.kp-h .kp-price',c);if(pr&&/^강사(양성 과정| 보수교육)$/.test(t)&&!/부가세/.test(pr.textContent))pr.textContent=pr.textContent+' (부가세 별도)'});
 $$('#kcl-price .kp-c').forEach(function(c){
  if(c.__kpg)return;c.__kpg=1;
  var t=($('.kp-h strong',c)||{}).textContent||'';t=t.trim();
  var list=PRICE[t],live=(list||[]).filter(function(x){return x.i>0});
  var box=el('div','kpg-buy');
  if(live.length){
   live.forEach(function(x,n){var a=el('a','kpg-pb'+(n?'':' p'),esc(x.l)+' →');a.href=shopUrl(x.i);box.appendChild(a)});
   if(ORG.test(t)){var q=el('a','kpg-pb','견적서 먼저 받기');q.href='#kcl-contact';box.appendChild(q)}
   c.classList.add('kpg-click');c.setAttribute('data-kpg-buy',shopUrl(live[0].i));
  }else if(list||ASK[t]){
   var a2=el('a','kpg-pb p',list?'결제 준비 중 · 견적·결제 문의 →':'견적 문의 →');a2.href='#kcl-contact';box.appendChild(a2);
  }else return;
  $$('a.kbtn[href*="shop_view"]',c).forEach(function(o){o.style.display='none'});
  var det=$('details',c);if(det)det.parentNode.insertBefore(box,det);else c.appendChild(box);
  c.addEventListener('click',function(e){var u=c.getAttribute('data-kpg-buy');if(!u)return;if(e.target.closest('a,button,details,summary,input,label'))return;location.href=u});
 });
}


/* ---------- 11. 나의 강의실 (2026-12-31): 허브 회원 → 확인 메일 → 1회 입장권 → 강의실 사이트 ---------- */
var ROOM='https://kcl-first-response-pilot.safellee.chatgpt.site',ROOMAUD=ROOM;
var ROOMPROOF=(function(){var h=String(location.hash||''),m=h.match(/^#kclconfirm=([a-f0-9]{64})$/);if(!/^#kclconfirm=/.test(h))return '';try{history.replaceState(history.state,'',location.pathname+location.search+'#kcl-classroom')}catch(e){}return m?m[1]:'bad'})();
function roomMe(){if(window.__kclMeP)return window.__kclMeP;window.__kclMeP=fetch('/dialog/join.cm',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:'back_url='}).then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');function v(n){var e=d.querySelector('[name="'+n+'"]');return e?String(e.value||'').trim():''}var o={email:v('uid'),name:v('name'),org:v('join_form_66751')};window.__kclMe=o;return o}).catch(function(){return {}});return window.__kclMeP}
function roomPass(email){
 try{var c=JSON.parse(ls('kcl_mp')||'null');if(c&&c.p&&c.u>Date.now()+120000)return Promise.resolve(c.p)}catch(e){}
 return post({action:'member_pass',email:email}).then(function(j){if(j&&j.ok&&j.pass){ls('kcl_mp',JSON.stringify({p:j.pass,u:j.until}));return j.pass}throw Error((j&&j.error)||'busy')});
}
function roomWho(){return roomMe().then(function(o){var em=String(o&&o.email||'').trim().toLowerCase();if(em.indexOf('@')<1)throw Error('identity');return roomPass(em).then(function(p){return {email:em,pass:p}})})}
var ROOMERR={identity:'KCL 허브 회원으로 확인되지 않았어요. 가입한 계정으로 로그인했는지 확인해 주세요.',member:'KCL 허브 회원으로 확인되지 않았어요. 가입한 계정으로 로그인했는지 확인해 주세요.',limit:'확인 메일을 짧은 시간에 여러 번 요청했어요. 조금 뒤 다시 시도해 주세요.',expired:'확인 링크가 만료됐거나 이미 쓴 링크예요. 아래에서 확인 메일을 다시 받아 주세요.',busy:'지금 확인이 몰려 있어요. 잠시 뒤 다시 시도해 주세요.',bad:'확인 링크 모양이 올바르지 않아요. 메일의 링크를 그대로 열어 주세요.'};
function roomMsg(t,ok){var m=document.getElementById('kpgRoomMsg');if(!m)return;m.textContent=t;m.className='kpg-rmsg'+(ok?' ok':' err');m.hidden=!t}
var ROOMSEC=el('section','kpg-room');ROOMSEC.id='kcl-classroom';ROOMSEC.setAttribute('aria-labelledby','kpgRoomT');
function roomPaint(){
 var guest=isGuest();
 ROOMSEC.innerHTML='<span class="kpg-ey">수강생 전용</span><h2 id="kpgRoomT">나의 강의실</h2>'+
  '<p class="kpg-ld">신청해 승인받은 교육 과정의 학습을 이어서 하고, 과제 피드백과 이수 현황을 확인하는 곳입니다. 강의실은 별도 사이트로 열립니다.</p>'+
  '<ol class="kpg-rsteps"><li>KCL 허브에 가입한 계정으로 로그인합니다.</li><li>아래 버튼으로 입장 확인 메일을 받습니다.</li><li>10분 안에 메일의 링크를 열면 강의실로 바로 들어갑니다. 휴대폰 메일 앱에서 열어도 됩니다.</li></ol>'+
  (guest?'<div class="kpg-rbtns"><a class="kpg-pb p" href="'+LOGIN+'">로그인하고 입장하기 →</a><a class="kpg-pb" href="'+JOIN+'">무료 회원 가입</a></div>'
        :'<div class="kpg-rbtns"><button type="button" class="kpg-pb p" id="kpgRoomMail">입장 확인 메일 받기</button></div>')+
  '<p class="kpg-rmsg" id="kpgRoomMsg" role="status" hidden></p>'+
  '<p class="kpg-rsub">새 과정 신청은 <a href="#kcl-course">교육·강사양성</a>에서 합니다. 예전에 받은 이메일·이용코드로 들어가려면 <a href="'+ROOM+'/" target="_blank" rel="noopener">강의실 사이트</a>에서 \'기존 이메일·이용코드로 입장\'을 누르세요.</p>';
 var b=document.getElementById('kpgRoomMail');if(b&&ROOMSEC.contains(b))b.addEventListener('click',roomAsk);
 else{var b2=ROOMSEC.querySelector('#kpgRoomMail');if(b2)b2.addEventListener('click',roomAsk)}
}
function roomAsk(){
 var b=ROOMSEC.querySelector('#kpgRoomMail');if(b){b.disabled=true;b.textContent='확인 중…'}roomMsg('',true);
 roomWho().then(function(w){return post({action:'classroom_link_request',audience:ROOMAUD,email:w.email,pass:w.pass,consent:'send'}).then(function(j){
  if(j&&j.ok){roomMsg(w.email+' 으로 입장 확인 메일을 보냈어요. 10분 안에 메일의 링크를 열어 주세요. 휴대폰에서 열어도 됩니다.',true)}
  else{if(j&&j.error==='identity')ls('kcl_mp',null);roomMsg(ROOMERR[(j&&j.error)||'busy']||ROOMERR.busy,false)}
 })}).catch(function(e){roomMsg(ROOMERR[e.message]||ROOMERR.busy,false)}).then(function(){if(b){b.disabled=false;b.textContent='입장 확인 메일 받기'}});
}
function roomEnter(proof){
 if(proof==='bad'){roomMsg(ROOMERR.bad,false);return}
 /* 메일 링크만으로 입장 (대표님 '바꾸기' 12-31): 허브 로그인 없이도, 휴대폰 메일 앱에서도 */
 roomMsg('강의실 입장을 확인하고 있어요…',true);
 post({action:'classroom_ticket_issue',audience:ROOMAUD,proof:proof}).then(function(j){
  if(j&&j.ok&&/^[A-Za-z0-9]{64}$/.test(j.ticket||'')){roomMsg('확인됐어요. 강의실로 이동합니다.',true);location.assign(ROOM+'/#kclclass='+j.ticket);return}
  roomMsg(ROOMERR[(j&&j.error)||'busy']||ROOMERR.busy,false);
 }).catch(function(){roomMsg(ROOMERR.busy,false)});
}
function roomRelink(){
 /* 예전 '교육센터' 링크(같은 사이트)를 허브 안 '나의 강의실'로 바꿉니다 */
 $$('a[href^="'+ROOM+'"]',KH).forEach(function(a){if(a.__kroom||ROOMSEC.contains(a))return;a.__kroom=1;
  var box=a.closest('[id]'),id=box&&box.id;
  a.setAttribute('href',id==='kcl-contact'?'#kcl-course':'#kcl-classroom');a.removeAttribute('target');a.removeAttribute('rel');
  if(a.classList.contains('fcard')){var b=$('b',a),d=$('.fd',a),s=$('.ff strong',a),tg=$('.ff .tag',a);if(b)b.textContent='나의 강의실';if(d)d.textContent='승인받은 교육 과정의 학습, 과제 피드백, 이수 현황';if(s)s.textContent='나의 강의실 열기 →';if(tg)tg.textContent='수강생'}
  else if(id==='kcl-contact'){a.textContent='교육 과정 신청 안내'}
  else if(id==='kcl-course'){a.textContent='나의 강의실에서 수강하기 →';var q=$$('p,span,small,div',box).filter(function(x){return x.children.length===0&&/수강 진도와 과제, 수료 확인을 교육센터에서 합니다/.test(x.textContent)})[0];if(q)q.textContent='승인받은 과정의 학습 진도, 과제 피드백, 이수 현황은 나의 강의실에서 봅니다.'}
  else{a.textContent='나의 강의실 →'}
 });
}
roomPaint();
window.addEventListener('hashchange',function(){var m=String(location.hash||'').match(/^#kclconfirm=(.*)$/);if(!m)return;var pr=/^[a-f0-9]{64}$/.test(m[1])?m[1]:'bad';try{history.replaceState(history.state,'',location.pathname+location.search+'#kcl-classroom')}catch(e){}go('kcl-classroom',false);setTimeout(function(){roomEnter(pr)},300)});

/* ---------- 7. 조립 ---------- */
var band2=kids[1]||kids[0];NAVSP=el('div','kpg-navsp');NAVSP.setAttribute('aria-hidden','true');KH.insertBefore(NAVSP,band2.nextSibling);NAV.classList.add('kpg-fix');try{NAV.style.fontFamily=getComputedStyle(KH).fontFamily}catch(e){}document.body.appendChild(NAV);
KH.insertBefore(HOME,HERO||NAVSP.nextSibling);KH.insertBefore(LINKSEC,LEGAL||null);KH.insertBefore(ROOMSEC,document.getElementById('kcl-region')||LINKSEC);roomRelink();setTimeout(roomRelink,1500);kids=[].slice.call(KH.children);
if(HERO)HERO.style.display='none';if(PATHS)PATHS.setAttribute('data-kpg-old','1');
document.body.appendChild(POP);document.body.appendChild(CM);document.body.appendChild(HELP);
KH.classList.add('kpg-on');
var startId=hashId(location.hash);if(!startId){var mk=(location.search.match(/[?&]kpg=(\w+)/)||[])[1];var mp=PAGES.filter(function(x){return x.k===mk})[0];if(mp)startId=mp.ids[0]||''}
if(!go(startId||null,false))go(null,false);
(function(){var pr=ROOMPROOF;try{var x=JSON.parse(ss('kclRoomProof')||'null');if(!pr&&x&&x.u>Date.now()){pr=x.p;go('kcl-classroom')}}catch(e){}ss('kclRoomProof',null);if(pr)setTimeout(function(){roomEnter(pr)},300)})();
hookSearch();setTimeout(hookSearch,1500);
stickNav();setTimeout(stickNav,800);window.addEventListener('scroll',function(){if(stickNav.r)return;stickNav.r=requestAnimationFrame(function(){stickNav.r=0;stickNav()})},{passive:true});window.addEventListener('resize',stickNav);
setTimeout(autoLogin,1600);setTimeout(lcAuto,1800);
hookPrice();addLogout();setTimeout(addLogout,1500);
/* 복사·캡처 막기 (대표님 12-31): 개인 코드만 복사 허용, 나머지 본문은 선택·복사·끌기·오른쪽 클릭·인쇄를 막고, 캡처 단축키나 창을 떠날 때 화면을 검게 가립니다. */
(function(){if(window.__kpgGuard)return;window.__kpgGuard=1;
 var CODE=/^\s*(?:[TMEG]|KCL)[-A-Z0-9]{5,24}\s*$/;
 function isField(t){return t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"],.kpg-cancopy')}
 function selText(){try{return String(window.getSelection()||'')}catch(e){return ''}}
 function markCodes(){try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;while(n=w.nextNode()){var v=n.nodeValue;if(v&&v.length<40&&CODE.test(v)&&n.parentElement&&!n.parentElement.classList.contains('kpg-cancopy'))n.parentElement.classList.add('kpg-cancopy')}}catch(e){}}
 document.documentElement.classList.add('kpg-guard');
 ['copy','cut'].forEach(function(ev){document.addEventListener(ev,function(e){var t=e.target;if(isField(t)&&(!selText()||CODE.test(selText())||t.closest('input,textarea')))return;if(CODE.test(selText()))return;e.preventDefault();e.stopImmediatePropagation();try{e.clipboardData&&e.clipboardData.setData('text/plain','')}catch(x){}note('본문은 복사할 수 없습니다. 개인 코드만 복사할 수 있어요.')},true)});
 document.addEventListener('contextmenu',function(e){if(isField(e.target))return;e.preventDefault()},true);
 document.addEventListener('dragstart',function(e){if(isField(e.target))return;e.preventDefault()},true);
 document.addEventListener('selectstart',function(e){if(isField(e.target))return;e.preventDefault()},true);
 document.addEventListener('keydown',function(e){var k=String(e.key||'').toLowerCase(),m=e.ctrlKey||e.metaKey;if(m&&(k==='p'||k==='s'||k==='u')){e.preventDefault();e.stopImmediatePropagation();note('이 화면은 인쇄·저장할 수 없습니다.')}
  if(m&&k==='a'&&!isField(e.target)){e.preventDefault()}
  if(e.key==='PrintScreen'||(e.shiftKey&&(e.metaKey||e.key==='Meta')&&/^[s345]$/.test(k)))shade(1600)},true);
 document.addEventListener('keyup',function(e){if(e.key==='PrintScreen'){shade(1600);try{navigator.clipboard&&navigator.clipboard.writeText('')}catch(x){}}},true);
 var SH=null,ht=null;function shade(ms){if(!SH){SH=el('div','kpg-gshade','<span>KOREA CONTENTS LAB · 화면 보호 중</span>');document.body.appendChild(SH)}SH.style.display='flex';clearTimeout(ht);if(ms)ht=setTimeout(unshade,ms)}
 function unshade(){if(SH)SH.style.display='none'}
 window.addEventListener('blur',function(){setTimeout(function(){var ae=document.activeElement;if(document.hasFocus()||(ae&&ae.tagName==='IFRAME'))return;shade(0)},0)});window.addEventListener('focus',function(){setTimeout(unshade,120)});
 document.addEventListener('visibilitychange',function(){if(document.hidden)shade(0);else setTimeout(unshade,120)});
 window.addEventListener('beforeprint',function(){shade(0)});window.addEventListener('afterprint',function(){unshade()});
 var nt=null,NB=null;function note(t){if(!NB){NB=el('div','kpg-gnote');document.body.appendChild(NB)}NB.textContent=t;NB.style.display='block';clearTimeout(nt);nt=setTimeout(function(){NB.style.display='none'},2200)}
 markCodes();setTimeout(markCodes,1500);setInterval(markCodes,4000);
})();
})();

(function(){
var d=document;
/* 방문 수와 단추 클릭 수: 구글 애널리틱스(광고용 신호는 끔) */
(function(){if(location.hostname!=='analysisong-kr.github.io')return;
var w=window,I='G-GJZVNBHQMT',p=location.pathname.replace(/^\/guide\//,'').replace(/index\.html$/,'')||'home';
w.dataLayer=w.dataLayer||[];function gtag(){w.dataLayer.push(arguments)}
gtag('js',new Date());gtag('config',I,{allow_google_signals:false,allow_ad_personalization_signals:false});
var g=d.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+I;d.head.appendChild(g);
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href'),k=h.indexOf('upaper.kr')>-1?'buy_click':/(^|\/)book\.html$/.test(h)?'preview_click':'';
if(k)gtag('event',k,{from_page:p})});
var f=d.querySelector('footer');if(f){var n=d.createElement('p');n.textContent='방문 수를 세려고 구글 애널리틱스를 씁니다. 쿠키가 저장되며 이름이나 연락처는 모으지 않습니다. 원하지 않으시면 브라우저에서 쿠키를 막으셔도 모든 내용을 보실 수 있습니다.';f.appendChild(n)}})();
/* 판매 시작 전 안내 */
if(Date.now()<Date.parse('2026-12-31T09:00:00+09:00')){[].forEach.call(d.querySelectorAll('.when'),function(e){e.textContent='12월 31일 오전 9시 판매 시작 예정입니다. 판매 페이지에서 미리 보기를 먼저 보실 수 있습니다.'})}
/* 휴대폰 아래쪽 안내: 본문 안내를 지나면 나오고, 맨 아래 안내가 보이면 사라짐 */
var h=d.querySelector('.hook'),b=d.querySelector('.book'),f=d.querySelector('.float'),off=false;
if(h&&b&&f){try{off=sessionStorage.getItem('f')==='1'}catch(e){}
var t=function(){f.classList.toggle('on',!off&&h.getBoundingClientRect().bottom<0&&b.getBoundingClientRect().top>innerHeight)};
f.querySelector('button').addEventListener('click',function(){off=true;try{sessionStorage.setItem('f','1')}catch(e){}t()});
addEventListener('scroll',t,{passive:true});t()}
/* 첫 화면 찾기 */
var q=d.getElementById('q');if(!q)return;
var U=[].slice.call(d.querySelectorAll('.uni')),none=d.getElementById('none'),n=function(t){return t.replace(/\s/g,'').toLowerCase()};
var A={hufs:'한국외대외대',sookmyung:'숙명여대숙대',ewha:'이화여대이대',uos:'서울시립대시립대',ssu:'숭실대',skku:'성균관대성대'};
function go(){var v=n(q.value).replace(/대학교$/,'대'),c=0;U.forEach(function(s){var h=n(s.querySelector('h3').textContent),name=h+h.replace('대학교','대')+(A[s.id]||''),hit=name.indexOf(v)>-1,k=0;
[].forEach.call(s.querySelectorAll('.links li'),function(l){var o=!v||hit||n(l.textContent).indexOf(v)>-1;l.hidden=!o;if(o)k++});s.hidden=!k;if(k)c++});none.hidden=c>0}
q.addEventListener('input',go);
q.form.addEventListener('submit',function(e){e.preventDefault();go();d.getElementById('univ').scrollIntoView();q.blur()});
})();

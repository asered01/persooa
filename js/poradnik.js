(function(){var D=document,Q=function(s,r){return [].slice.call((r||D).querySelectorAll(s))};
/* typy programów */
var B=Q('.n5-gb button'),P=Q('.n5-g2');B.forEach(function(b,i){b.onclick=function(){B.forEach(function(x,k){x.setAttribute('aria-pressed',k==i);P[k].hidden=k!=i})}});
/* lista kontrolna: zaznaczenia zostają w przeglądarce, a do formularza trafia to, czego brakuje */
var K=D.getElementById('n5-gk'),C=Q('input',K),o=K.querySelector('.n5-gj'),key='persooa-lista';try{var s=JSON.parse(localStorage.getItem(key)||'[]');C.forEach(function(c){c.checked=s.indexOf(c.value)>=0})}catch(e){}
function lic(){var n=C.filter(function(c){return c.checked}).length;o.querySelector('b').textContent=n+' z 15';o.querySelector('u').style.width=n/15*100+'%';o.querySelector('span').textContent=!n?'Zaznacz, co masz już gotowe.':n<8?'Dobry początek. Resztę możemy ułożyć razem.':n<15?'Większość gotowa. Zostały szczegóły, które decydują o koszcie.':'Komplet. Można planować wdrożenie.';o.querySelector('button').textContent=n<15?'Omów to, czego brakuje':'Umów rozmowę';try{localStorage.setItem(key,JSON.stringify(C.filter(function(c){return c.checked}).map(function(c){return c.value})))}catch(e){}}
K.addEventListener('change',lic);lic();o.querySelector('button').onclick=function(){var b=C.filter(function(c){return !c.checked}).map(function(c){return '- '+c.parentNode.textContent.trim()});n5r('Przygotowanie programu lojalnościowego',b.length&&b.length<15?'Brakuje nam jeszcze:\n'+b.join('\n'):'')};
/* rachunek: koszt nagród i wzrost sprzedaży, przy którym się zwracają */
var R=D.getElementById('n5-gq'),f=R.querySelector('form'),z=function(n){return Math.round(n).toLocaleString('pl-PL').replace(/\s/g,'\u00a0')};
function rach(){var s=+f.s.value,m=+f.m.value/100,r=+f.r.value/100,u=+f.u.value/100,k=s*r*u,g=r*u/(m-r*u),O=Q('output',f);O[0].textContent=z(s)+' zł';O[1].textContent=z(m*100)+'%';O[2].textContent=(r*100).toLocaleString('pl-PL')+' zł';O[3].textContent=z(u*100)+'%';
R.querySelector('[data-o=k]').textContent=z(k)+' zł';R.querySelector('[data-o=g]').textContent=m-r*u<=.005?'nie zwróci się':(g*100).toLocaleString('pl-PL',{maximumFractionDigits:1})+'%';Q('input',f).forEach(function(i){i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%')})}
f.addEventListener('input',rach);f.onsubmit=function(){return false};rach();
/* spis: podświetla rozdział, który czytasz */
var A=Q('.n5-gn a');if('IntersectionObserver' in window){var I=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting)A.forEach(function(a){var c=a.hash.slice(1)==e.target.id;if(c){a.setAttribute('aria-current','true');if(innerWidth<1001){var l=a.closest('ol');l.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})}}else a.removeAttribute('aria-current')})})},{rootMargin:'-22% 0px -70% 0px'});Q('.n5-gr').forEach(function(x){I.observe(x)})}
})();

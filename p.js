window.__gv={ad:'merkez-2026-12-31-ss256-5urun',klasor:'momentus',satir:["21774|8697650960871|SS256G-02SG|3|d3f747c112cd5443bcfe63fb3cdfc8200fcd9663|momentus", "21775|8697650962400|SS256T-15SG|3|d3f747c112cd5443bcfe63fb3cdfc8200fcd9663|momentus", "18081|8697650960840|SS256S-02SS|3|d3f747c112cd5443bcfe63fb3cdfc8200fcd9663|momentus", "21895|8684718709657|SS256G-15SG|3|fa27aa28aaea1380e95c620b99d79f5c3f475de2|momentus", "21896|8697650960857|SS256T-02SG|3|fa27aa28aaea1380e95c620b99d79f5c3f475de2|momentus"]};

/* Ticimax WS görsel yükleme paneli. Önce veri tanımlanır:
   window.__gv={ad:'seiko-2026-12',klasor:'seiko',satir:['KARTID|BARKOD|STOKKODU|GORSELSAYISI|COMMITSHA', ...]} */
(()=>{const G=window.__gv,L=G.satir.map(r=>{const [k,b,c,n,s,f]=r.split('|').map(v=>v.trim());return{k:+k,b,c,n:+n,s,f:f||G.klasor}});
const kotu=L.filter(o=>!o.k||!o.b||!o.c||!(o.n>0)||!/^[0-9a-f]{40}$/.test(o.s)),ks=new Set(L.map(o=>o.k)),bs=new Set(L.map(o=>o.b));
if(kotu.length||ks.size!=L.length||bs.size!=L.length)return 'VERİ HATALI: '+(kotu.map(o=>o.c).join(', ')||'tekrar eden kart ID veya barkod');
const MAG='48631',DK='__gorsel_ok_'+G.ad,ok=new Set(JSON.parse(localStorage.getItem(DK)||'[]')),$=i=>document.getElementById(i);if($('__ws'))$('__ws').remove();
const p=document.createElement('div');p.id='__ws';p.style.cssText='position:fixed;top:12px;right:12px;z-index:2147483647;background:#fff;border:2px solid #111;border-radius:10px;padding:14px;width:430px;font:14px/1.4 sans-serif;color:#111;box-shadow:0 8px 30px rgba(0,0,0,.3)';
p.innerHTML='<b>Ürün görselleri: '+L.length+' ürün (WS)</b><div style="margin:6px 0">Her üründe eski görseller silinir, yenileri yüklenir. Önce 1 ürün denenir, doğru çıkarsa devam eder. Bitene kadar bu sekmeyi kapatmayın, bu sekmede gezinmeyin.</div><input id="__wsk" type="password" autocomplete="off" placeholder="WS yetki kodu" style="width:100%;box-sizing:border-box;padding:6px;border:1px solid #999;border-radius:6px"><button id="__wsb" style="margin-top:8px;width:100%;padding:8px;background:#10b981;color:#fff;border:0;border-radius:6px;font-weight:700">Başlat</button><button id="__wsd" style="margin-top:6px;width:100%;padding:6px;border:1px solid #999;border-radius:6px;background:#fff;color:#111">Durdur</button><div id="__wss" style="margin-top:8px;font-weight:bold"></div><div id="__wsl" style="margin-top:6px;max-height:280px;overflow:auto;font-size:12px"></div>';
document.body.appendChild(p);
let KOD='',dur=false,akt=-1;const rep=window.__wsrep={};
const x=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])),sl=t=>new Promise(r=>setTimeout(r,t));
const lg=(t,c)=>{const d=document.createElement('div');d.textContent=t;if(c)d.style.color=c;$('__wsl').appendChild(d);$('__wsl').scrollTop=1e9},st=t=>$('__wss').textContent=window.__wsdurum=t;
const g=(t,n)=>(t.match(new RegExp('<(?:\\w+:)?'+n+'(?:\\s[^>]*)?>([^<]*)<'))||[])[1];
/* credentials:'omit' şart: oturum çerezi giderse sunucu istekleri tek tek sıraya sokar */
async function call(op,inner,deneme){let son;for(let t=0;t<deneme;t++){let r,tx;try{r=await fetch('/Servis/UrunServis.svc',{method:'POST',credentials:'omit',headers:{'Content-Type':'text/xml; charset=utf-8','SOAPAction':'"http://tempuri.org/IUrunServis/'+op+'"'},body:'<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><'+op+' xmlns="http://tempuri.org/"><UyeKodu>'+x(KOD)+'</UyeKodu><request xmlns:a="http://schemas.datacontract.org/2004/07/">'+inner+'</request></'+op+'></s:Body></s:Envelope>'});tx=await r.text()}catch(e){son='ağ: '+e.message;await sl(3000*(t+1));continue}
 if([429,502,503,504,524].includes(r.status)){son='HTTP '+r.status;await sl(8000*(t+1));continue}
 const f=g(tx,'faultstring');if(!r.ok||f||g(tx,'IsError')=='true')throw new Error((f||g(tx,'ErrorMessage')||'HTTP '+r.status).slice(0,250).split(KOD).join('***'));return tx}throw new Error(son)}
async function sel(k){const t=await call('SelectUrunResim','<a:Aktif>'+akt+'</a:Aktif><a:EklemeTarihiBas>2000-01-01T00:00:00</a:EklemeTarihiBas><a:EklemeTarihiSon>2035-01-01T00:00:00</a:EklemeTarihiSon><a:UrunId>0</a:UrunId><a:UrunKartiId>'+k+'</a:UrunKartiId>',4);
 return [...t.matchAll(/<(?:\w+:)?Resim>([\s\S]*?)<\/(?:\w+:)?Resim>/g)].map(m=>({a:g(m[1],'Aktif')!='false',id:+g(m[1],'ID'),ad:(g(m[1],'ResimAdi')||'').split('/').pop(),s:+g(m[1],'Sira'),k:+g(m[1],'UrunKartiID')})).filter(o=>o.a&&(!o.k||o.k==k)).sort((a,b)=>a.s-b.s||a.id-b.id)}
const img=u=>new Promise((r,j)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>j(new Error('görsel açılmadı'));i.src=u});
const cv=(i,w)=>{const c=document.createElement('canvas');c.width=c.height=w;const q=c.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,w,w);q.imageSmoothingQuality='high';q.drawImage(i,0,0,w,w);return c};
const iz=i=>cv(cv(i,128),16).getContext('2d').getImageData(0,0,16,16).data;
const fark=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=Math.abs(a[i]-b[i]);return s/a.length*4/3};
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(b)});
const jpg=(i,w)=>cv(i,w).toDataURL('image/jpeg',.9).split(',')[1];
async function hazir(o,i){const u='https://cdn.jsdelivr.net/gh/markasaatcilik/urun-gorselleri@'+o.s+'/'+o.f+'/'+encodeURIComponent(o.c)+'_'+i+'.jpg';for(let t=0;t<4;t++){try{const r=await fetch(u),b=await r.blob();if(r.ok&&b.type=='image/jpeg'&&b.size>5000){const ou=URL.createObjectURL(b),m=await img(ou);
 /* ResimFormat NOKTALI ".jpg" olmalı: "jpg" reddediliyor ama eski görselleri yine de siliyor */
 const v={i,z:iz(m),x:'<a:WebUrunResim><a:ResimAdi>'+x(o.b)+'_'+i+'.jpg</a:ResimAdi><a:ResimBuyuk>'+await b64(b)+'</a:ResimBuyuk><a:ResimFormat>.jpg</a:ResimFormat><a:ResimSira>'+i+'</a:ResimSira><a:ResimUrunDetay>'+jpg(m,1200)+'</a:ResimUrunDetay><a:ResimUrunListe>'+jpg(m,500)+'</a:ResimUrunListe><a:UrunKartiID>'+o.k+'</a:UrunKartiID></a:WebUrunResim>'};URL.revokeObjectURL(ou);return v}}catch(e){}await sl(1500*(t+1))}throw new Error('kaynak görsel alınamadı: '+i+' (ürüne dokunulmadı)')}
/* tek istekte tek görsel; yükleme isteği kendi içinde tekrarlanmaz, kopya oluşmasın */
const yuk=(sil,v)=>call('UrunResimYukle','<a:EslestirmeTipi>Barkod</a:EslestirmeTipi><a:OncekiResimleriSil>'+sil+'</a:OncekiResimleriSil><a:ResimAyraci>95</a:ResimAyraci><a:ResimOlmayanlaraResimEkle>false</a:ResimOlmayanlaraResimEkle><a:Resimler>'+v.x+'</a:Resimler><a:VaryasyonaResimYukle>false</a:VaryasyonaResimYukle>',1);
async function kontrol(o,I){let r;for(let t=0;t<5;t++){r=await sel(o.k);if(r.length==o.n)break;await sl(2000)}
 if(r.length!=o.n)return[r,'sayı '+r.length+'/'+o.n];
 for(let i=0;i<o.n;i++){let d=999;for(let t=0;t<5&&d>12;t++){try{d=fark(iz(await img('https://static.ticimax.cloud/'+MAG+'/uploads/urunresimleri/buyuk/'+r[i].ad+'?k='+Date.now())),I[i].z)}catch(e){}if(d>12)await sl(2000)}if(d>12)return[r,(i+1)+'. görsel '+(d==999?'sitede açılmadı':'farklı (sıra hatası olabilir)')]}
 return[r,'']}
async function isle(o){const I=await Promise.all(Array.from({length:o.n},(_,i)=>hazir(o,i+1)));const once=await sel(o.k);let r=[],h='';
 for(let d=0;d<3;d++){h='';try{const ms=(await yuk(true,I[0])).match(/<(?:\w+:)?Mesaj>([^<]+)</);
   for(let i=1;i<I.length;i+=5){const s=await Promise.allSettled(I.slice(i,i+5).map(v=>yuk(false,v)));const e=s.find(q=>q.status=='rejected');if(e)throw e.reason}
   [r,h]=await kontrol(o,I);if(h&&ms)h+=' ['+ms[1]+']'}catch(e){h=e.message}
  if(!h)break;await sl(15000*(d+1))}
 rep[o.c]={kart:o.k,once:once.map(q=>q.ad),sonra:r.map(q=>q.ad),durum:h||'OK'};if(h)throw new Error(h);ok.add(o.k);localStorage.setItem(DK,JSON.stringify([...ok]));return once.length}
$('__wsd').onclick=()=>{dur=true;st('Durduruluyor…')};
$('__wsb').onclick=async()=>{const v=$('__wsk').value.trim();if(v)KOD=v;if(!KOD)return;$('__wsk').value='';$('__wsb').disabled=true;dur=false;window.__wsbitti=0;const hata=[];
 try{st('Okuma testi…');const Q=L.filter(o=>!ok.has(o.k));let e=[];if(Q.length){for(const o of Q.slice(0,5)){for(akt of [-1,1,0]){e=await sel(o.k);if(e.length)break}if(e.length){lg('Okuma tamam: '+o.c+' şu an '+e.length+' görsel','#036');break}}
  if(!e.length){akt=-1;lg('İlk ürünlerde kayıtlı görsel yok (yeni ürün olabilir), deneme ürünüyle sınanacak','#a60')}
  st('Deneme: '+Q[0].c);const n=await isle(Q[0]);lg('✅ Deneme doğru: '+Q[0].c+' '+n+' → '+Q[0].n+', devam ediliyor','#0a7d4f')}
  let i=1,ard=0;const isci=async()=>{while(i<Q.length&&!dur){const o=Q[i++];try{const n=await isle(o);ard=0;lg('✅ '+o.c+': '+n+' → '+o.n)}catch(e){hata.push(o.c);lg('❌ '+o.c+': '+e.message,'#c00');if(++ard>=4){dur=true;lg('Üst üste 4 hata, durduruldu','#c00')}}st(L.filter(o=>ok.has(o.k)).length+' / '+L.length+' ürün tamam'+(hata.length?', '+hata.length+' hatalı':''));await sl(300)}};
  await Promise.all([isci(),isci()]);st((dur?'Durdu: ':'Bitti: ')+L.filter(o=>ok.has(o.k)).length+' / '+L.length+' ürün tamam'+(hata.length?' • hatalı: '+hata.join(', '):''))
 }catch(e){lg('HATA: '+e.message+' (durduruldu)','#c00');st('Hata ile durdu')}
 window.__wsbitti=1;$('__wsb').disabled=false;$('__wsb').textContent='Kalanlara devam et'};
return 'panel hazır '+L.length+' ürün, daha önce biten '+L.filter(o=>ok.has(o.k)).length})()

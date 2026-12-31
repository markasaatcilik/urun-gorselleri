(()=>{const URLS=[[21895, "momentus-ss256g-15sg-kadin-kol-saati"], [21896, "momentus-ss256t-02sg-kadin-kol-saati"]];
const GR=[[18081, 21774, 21775, 21895, 21896]];const N={"18081": "SS256S-02SS", "21774": "SS256G-02SG", "21775": "SS256T-15SG", "21895": "SS256G-15SG", "21896": "SS256T-02SG"};
const G=GR.flat();const T=[];for(const g of GR)for(const k of g)T.push([k,N[k],[k,...g.filter(i=>i!==k)]]);
const old=document.getElementById('__ws');if(old)old.remove();
const p=document.createElement('div');p.id='__ws';
p.style.cssText='position:fixed;top:12px;right:12px;z-index:2147483647;background:#fff;border:2px solid #111;border-radius:10px;padding:14px;width:420px;font:14px/1.4 sans-serif;color:#111;box-shadow:0 8px 30px rgba(0,0,0,.3)';
p.innerHTML='<b>Momentus SS256 (5 ürün) — link düzelt + renk seçenekleri (WS)</b><div style="margin:8px 0 4px">WS yetki kodunu yapıştırın:</div><input id="__wsk" type="password" style="width:100%;padding:6px;border:1px solid #999;border-radius:6px"><button id="__wsb" style="margin-top:8px;width:100%;padding:8px;background:#10b981;color:#fff;border:0;border-radius:6px;font-weight:700">Başlat</button><div id="__wss" style="margin-top:8px;font-weight:bold"></div><div id="__wsl" style="margin-top:6px;max-height:300px;overflow:auto;font-size:12px"></div>';
document.body.appendChild(p);
let KOD='';const x=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
const lg=(t,c)=>{const d=document.createElement('div');d.textContent=t;if(c)d.style.color=c;const b=document.getElementById('__wsl');b.appendChild(d);b.scrollTop=b.scrollHeight};
const st=t=>document.getElementById('__wss').textContent=t;const sl=ms=>new Promise(r=>setTimeout(r,ms));
async function call(op,inner){for(let t=0;t<4;t++){const r=await fetch('/Servis/UrunServis.svc',{method:'POST',headers:{'Content-Type':'text/xml; charset=utf-8','SOAPAction':'"http://tempuri.org/IUrunServis/'+op+'"'},body:'<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><'+op+' xmlns="http://tempuri.org/"><UyeKodu>'+x(KOD)+'</UyeKodu>'+inner+'</'+op+'></s:Body></s:Envelope>'});
 if(r.status===429){await sl(8000*(t+1));continue}const tx=await r.text();const f=(tx.match(/<faultstring[^>]*>([\s\S]*?)<\/faultstring>/i)||[])[1];const ie=(tx.match(/IsError>(true)</i)||[])[1];const em=(tx.match(/ErrorMessage>([^<]+)</i)||[])[1];if(!r.ok||f||ie)throw new Error(f||em||('HTTP '+r.status));return tx}throw new Error('429 çok istek')}
async function sel(k){const tx=await call('SelectIlgiliUrun','<UrunKartiID>'+k+'</UrunKartiID><IlgiliUrunKartiID>0</IlgiliUrunKartiID>');
 return [...tx.matchAll(/<(?:\w+:)?IlgiliUrun>([\s\S]*?)<\/(?:\w+:)?IlgiliUrun>/g)].map(m=>({i:+((m[1].match(/IlgiliUrunKartiID>(\d+)</)||[])[1]),u:+((m[1].match(/:UrunKartiID>(\d+)</)||[])[1])})).filter(o=>o.u===k).map(o=>o.i)}
const same=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
const dl=(name,rows)=>{const csv='﻿'+rows.map(r=>r.join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;document.body.appendChild(a);a.click()};
document.getElementById('__wsb').onclick=async()=>{KOD=document.getElementById('__wsk').value.trim();if(!KOD)return;document.getElementById('__wsk').value='';document.getElementById('__wsb').disabled=true;
 const rep=[['ISLEM','KART','STOKKODU','ONCE','SONRA','DURUM']];
 try{
  // 1) yedek + okuma testi
  const cur={};for(const [k,c] of T){cur[k]=await sel(k);await sl(250)}
  if((await sel(19719)).length===0){lg('Okuma testi boş döndü — hiçbir şey değiştirilmedi, durduruldu.','#c00');st('Durduruldu');return}
  for(const r of T)r[2]=[...new Set([...r[2],...cur[r[0]]])];
  lg('Yedek okundu ('+G.length+' ürün).','#036');
  // 2) URL
  for(const [id,url] of URLS){const tx=await call('UpdateUrl','<request xmlns:a="http://schemas.datacontract.org/2004/07/"><a:Dil>tr</a:Dil><a:ID>'+id+'</a:ID><a:Tip>Urun</a:Tip><a:Url>'+x(url)+'</a:Url></request>');
   await sl(600);let yd='?';try{const a=await fetch('/'+url+'?_='+Date.now(),{redirect:'manual',cache:'no-store'});yd=a.type==='opaqueredirect'?'yonlendirme':a.status}catch(e){}
   rep.push(['URL',id,'','','/'+url,yd]);lg((yd===200?'✅ ':'❌ ')+'Link: /'+url+' → '+yd,yd===200?'#0a7d4f':'#c00');if(yd!==200)throw new Error('Yeni link açılmadı')}
  // 3) ilgili
  let ok=0;for(const [k,c,t] of T){
   if(same(cur[k],t)){ok++;rep.push(['ILGILI',k,c,cur[k].join(','),t.join(','),'ZATEN DOGRU']);lg('✅ '+c+' zaten doğru','#0a7d4f');continue}
   await call('DeleteIlgiliUrun','<UrunKartiID>'+k+'</UrunKartiID>');await sl(200);
   await call('SaveIlgiliUrun','<list xmlns:a="http://schemas.datacontract.org/2004/07/">'+t.map((i,j)=>'<a:IlgiliUrun><a:IlgiliUrunKartiID>'+i+'</a:IlgiliUrunKartiID><a:Sira>'+(j+1)+'</a:Sira><a:UrunKartiID>'+k+'</a:UrunKartiID></a:IlgiliUrun>').join('')+'</list>');
   await sl(300);const now=await sel(k);const d=same(now,t)?'OK':'FARKLI ('+now.length+')';rep.push(['ILGILI',k,c,cur[k].join(','),t.join(','),d]);
   lg((d==='OK'?'✅ ':'❌ ')+c+': '+cur[k].length+' → '+t.length+' '+d,d==='OK'?'#0a7d4f':'#c00');if(d!=='OK')throw new Error(c+' doğrulanamadı');ok++;await sl(400)}
  st('Bitti: link OK, ilgili '+ok+'/'+T.length+' OK. Rapor indirildi.')
 }catch(e){lg('HATA: '+e.message+' — durduruldu.','#c00');st('Hata ile durdu, rapor indirildi.')}
 dl('ss256_ws_rapor.csv',rep)};
})();

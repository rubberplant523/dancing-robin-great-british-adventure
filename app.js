(() => {
'use strict';
const $=id=>document.getElementById(id);
const looks=[['Fair',[['v02','Blonde bob'],['v05','Auburn & glasses'],['v06','Ginger waves'],['v07','Brown side part'],['v08','Blonde bunches']]],['Medium',[['v01','Chestnut curls'],['v04','Dark waves'],['v09','Black bob'],['v10','Single braid'],['v11','Short dark curls']]],['Deep',[['v03','Coily puffs'],['v12','Short coils'],['v13','Box braids'],['v14','Two-strand twists'],['v15','Rounded Afro']]]];
const names=Object.fromEntries(looks.flatMap(g=>g[1]));
const ext=window.GBA_R12||{}, causeway=ext.causeway, causewayDraft=causeway.status==='composition draft';
const fallbackPlace={number:12,id:'causeway',name:'Giant’s Causeway',map_name:'Giant’s Causeway',kind:'landmark',fact:'About 40,000 basalt columns were formed by volcanic activity around 60 million years ago.',hunt:'Look for the storyteller, giant boot and the food-and-music market.',status:'composition_draft'};
const mapData=ext.map?.data||{...(window.GBA_MAP||{}),places:[...(window.GBA_MAP?.places||[]).filter(p=>p.id!=='palace'),fallbackPlace,...(window.GBA_MAP?.places||[]).filter(p=>p.id==='palace').map(p=>({...p,number:13}))]};
const mapLabel=ext.map?'Illustrated journey map showing all thirteen adventures':'Illustrated map of the first twelve adventures; Giant’s Causeway is listed separately until the map update.';
const placeScene=id=>({conwy:'castle',highland:'highlands','giants-causeway':'causeway',giantscauseway:'causeway'}[id]||id);
const pages=[
{id:'cover',short:'Cover',title:'Front cover',kind:'cover',status:'Cover artwork review'},
{id:'dedication',short:'Dedication',title:'Your dedication',kind:'dedication',status:'Text preview'},
{id:'map',short:'Map',title:'Our journey across the UK',kind:'map',status:'Illustrated map review'},
{id:'fete',short:'Village fête',title:'The Great Village Fête',challenge:'Follow the excitement at the village fête.',clue:'Look for a lively village race.',fact:'The village fête is an imagined celebration of British community traditions.',site:'Village fête',kind:'spread'},
{id:'brighton',short:'Brighton',title:'Chaos at Brighton Pier',challenge:'What has gone wrong at the seaside?',clue:'Look around the beach where children are playing.',fact:'Brighton Palace Pier opened in May 1899.',site:'Brighton Palace Pier',source:'https://www.brightonpier.co.uk/info-support/history/',kind:'spread'},
{id:'castle',short:'Conwy Castle',title:'A Knight to Remember',challenge:'There’s a medieval festival in full swing.',clue:'Look for the hobbyhorse race.',fact:'Conwy Castle (Castell Conwy) has eight tall towers and was built more than 700 years ago.',site:'Conwy Castle',source:'https://cadw.gov.wales/visit/places-to-visit/castell-conwy',kind:'spread'},
{id:'dover',short:'Dover',title:'The Great Coastal Regatta',challenge:'Can you follow the wind along the coast?',clue:'Look for a runaway cap.',fact:'The White Cliffs of Dover were formed from chalk on an ancient seabed.',site:'White Cliffs of Dover',source:'https://www.nationaltrust.org.uk/visit/kent/the-white-cliffs-of-dover',kind:'spread'},
{id:'stonehenge',short:'Stonehenge',title:'The Mystery of Stonehenge',challenge:'Who is making an unexpected discovery?',clue:'Look near the archaeological dig.',fact:'Some of Stonehenge’s smaller stones came from the Preseli Hills in south-west Wales.',site:'Stonehenge',source:'https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/',kind:'spread'},
{id:'highlands',short:'Highland Games',title:'Highland Hullabaloo',challenge:'Which competitors are in for a surprise?',clue:'Look for the sack race.',fact:'In the caber toss, competitors try to turn a long wooden pole end over end.',site:'Scottish Highlands',source:'https://www.visitscotland.com/things-to-do/events/highland-games',kind:'spread'},
{id:'london',short:'London',title:'London in a Flap',challenge:'Follow the windy chaos by the Thames.',clue:'Look for a very windy moment.',fact:'Tower Bridge opened in 1894 and can lift its roadways for passing ships.',site:'Tower Bridge',source:'https://www.towerbridge.org.uk/about-us',kind:'spread'},
{id:'railway',short:'Railway',title:'Full Steam Ahead',challenge:'What is causing the station chaos?',clue:'Look for the runaway luggage and scarf.',fact:'An imagined railway station with steam and modern trains inspired by Britain’s railway heritage.',site:'York-inspired railway',kind:'spread'},
{id:'football',short:'Football',title:'The Beautiful Game',challenge:'Find our explorer among the football fans.',clue:'Look for the little football target game.',site:'Wembley-inspired football',kind:'spread'},
{id:'lakedistrict',short:'Lake District',title:'Lake District Adventure',challenge:'What has the wind blown away?',clue:'Look for the wind-blown blue hat.',site:'Lake District',kind:'spread'},
{id:'christmas',short:'Christmas',title:'Christmas Capers',challenge:'Who is making their way across the ice?',clue:'Look at the skaters.',site:'York Christmas market',kind:'spread'},
{id:'causeway',short:'Giant’s Causeway',title:'Giant’s Causeway Adventure',challenge:'Explore the coast and the lively market.',clue:'Look for the explorer racing toward the folk musicians.',site:'Giant’s Causeway',source:'https://www.nationaltrust.org.uk/visit/northern-ireland/giants-causeway',kind:'spread'},
{id:'palace',short:'Palace',title:'Royal Garden Party',challenge:'Can you spot our little explorer at the celebration?',clue:'Look near the garden party relay.',site:'Buckingham Palace',kind:'spread'},
{id:'back',short:'Back cover',title:'Back cover',kind:'back',status:'Cover artwork review'}
];
const mapAsset=ext.map?.asset||'r75-journey-map.webp',manifest={...window.GBA_SCENES,causeway},total=pages.length;
const spreadPages=pages.filter(p=>p.kind==='spread');
const legacyThumbOrder=['fete','brighton','castle','dover','stonehenge','highlands','london','railway','football','lakedistrict','christmas','palace'];
for (const place of mapData.places) {
 const p=spreadPages.find(p=>p.id===placeScene(place.id));
 if(p){p.fact=place.fact;p.site=place.kind==='landmark'?place.name:(place.map_name||place.name);p.hunt=place.hunt;p.mapPlace=place;}
}
const nativeCount=spreadPages.filter(p=>manifest[p.id]?.status==='artwork review').length;
$('native-count').textContent=String(nativeCount);
$('scene-count').textContent=String(spreadPages.length);
$('variant-count').textContent=String(nativeCount*15);
$('map-overview').src=mapAsset; $('map-overview').alt=mapLabel;
$('map-caption').textContent=ext.map?'Tap to enlarge. Explore thirteen illustrated stops, including Northern Ireland; imagined scenes and regional markers are labelled.':'Tap to enlarge the existing twelve-stop map. Giant’s Causeway has its own destination card and navigation below; the new thirteen-stop atlas is awaiting integration.';
$('review-gate').textContent=causewayDraft?'The new Causeway artwork is a composition draft, without a personalised child. Approval is paused until the final independent appearance artwork and map are installed.':!ext.map?'The personalised Causeway artwork is in review. Approval is paused until the updated thirteen-stop atlas is installed.':!ext.challenges?'Approval is paused until all ten Causeway search challenges are visually verified.':'Demo only. No purchase, payment or printing.';

let selected='v01',index=0,seq=0,viewed=new Set(),approval=null,hintOpen=false,pageLoading=false,zoom=1,viewerPage=null,failed=false;
const cache=new Map();
const safeName=()=>$('name').value.trim().normalize('NFC')||'Your explorer';
const currentPage=()=>pages[index];
const validName=()=>{const s=$('name').value.trim().normalize('NFC');return !!s&&[...s].length<=40&&[...s].every(c=>c.charCodeAt(0)>=32&&c.charCodeAt(0)!==127)};
let dedicationMode='blank';
const dedication=()=>$('dedication').value.trim();
const suggestion=()=> 'For '+safeName()+', our little explorer. A brilliantly bonkers journey across the UK.';
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const img=(src,cls,alt='')=>{let n=el('img',cls);n.alt=alt;n.src=src;n.draggable=false;return n};
function load(src){
 if(cache.has(src))return cache.get(src);
 const p=new Promise((ok,err)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{cache.delete(src);err(Error(src))};i.src=src});
 cache.set(src,p);return p;
}
function needed(page,variant){
 if(page.kind==='spread'){const d=manifest[page.id];if(!d)throw Error('Missing '+page.id);return d.atlas?[d.background,d.atlas]:[d.background]}
 if(page.kind==='cover')return['r74-front-art.webp',variant+'.webp','r73-cover-logo.webp','r73-cover-shadow.webp'];
 if(page.kind==='back')return['r74-back-art.webp','r73-cover-logo.webp'];
 if(page.kind==='map')return[mapAsset];return[];
}
const NS='http://www.w3.org/2000/svg', cm=window.GBA_COVER, pt=25.4/72;
function svgNode(tag,attrs={},value){const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(value!==undefined)n.textContent=value;return n}
const ctx=document.createElement('canvas').getContext('2d');
function textWidth(t,size){ctx.font='700 '+(size*pt)+'px "R73 Title"';return ctx.measureText(t).width}
function fit(t,max){return Math.min(max,(cm.width-30)*max/textWidth(t,max))}
function titlePlan(name){
 const full='Where’s '+name+'?',s=fit(full,80);
 if(s>=52)return{lines:[[full,s,237]],sub:215,kicker:204};
 const n=name+'?',size=fit(n,66);
 if(size>=31)return{lines:[['Where’s',49,248],[n,size,224]],sub:205};
 let best=null;for(let i=2;i<n.length-1;i++){const a=n.slice(0,i).trimEnd(),b=n.slice(i).trimStart();if(!a||!b)continue;const penalty=' -'.includes(n[i-1])?0:' -'.includes(n[i])?1:4;const t=Math.min(fit(a,54),fit(b,54)),score=t-penalty*2;if(!best||score>=best.score)best={a,b,t,score}}
 return{lines:[['Where’s',42,250],[best.a,best.t,233],[best.b,best.t,215]],sub:197}
}
function coverBoard(variant){
 const svg=svgNode('svg',{viewBox:'0 0 '+cm.width+' '+cm.height,role:'presentation',class:'r73-svg'});
 function picture(src,x,y,width,height,cls){svg.append(svgNode('image',{href:src,x,y,width,height,class:cls||'',preserveAspectRatio:'none'}))}
 function line(text,size,baseline,cls,color='#23463f',family='R73 Title'){svg.append(svgNode('text',{x:cm.centre,y:306-baseline,'text-anchor':'middle','font-size':size*pt,'font-family':family,'font-weight':700,fill:color,class:cls},text))}
 picture('r74-front-art.webp',0,0,cm.width,cm.height,'r73-art');
 picture('r73-cover-shadow.webp',cm.centre-29,306-(44.5+7.8),58,7.8,'r73-shadow');
 picture(variant+'.webp',...cm.variants[variant],'r73-child');
 picture('r73-cover-logo.webp',cm.centre-14,306-267-cm.logoHeight,28,cm.logoHeight,'r73-logo');
 const name=safeName(),plan=titlePlan(name);
 for(const [text,size,y] of plan.lines)line(text,size,y,'r73-title-line');
 line('The Great British Adventure',36,plan.sub,'r73-subtitle','#a84b39');
 if(plan.kicker)line('A PERSONALISED SEARCH-AND-FIND BOOK',11.5,plan.kicker,'r73-kicker','#23463f','R73 Tag');
 svg.setAttribute('aria-label','Where’s '+name+'?');return svg;
}
function backBoard(){
 const svg=svgNode('svg',{viewBox:'0 0 '+cm.width+' '+cm.height,role:'presentation',class:'r73-svg r74-back-svg','aria-label':'Illustrated back cover, thirteen adventures'});
 function picture(src,x,y,width,height,cls){svg.append(svgNode('image',{href:src,x,y,width,height,class:cls||'',preserveAspectRatio:'none'}))}
 function line(text,size,baseline,cls,color='#23463f',family='R73 Title',weight=700){svg.append(svgNode('text',{x:cm.centre,y:306-baseline,'text-anchor':'middle','font-size':size*pt,'font-family':family,'font-weight':weight,fill:color,class:cls},text))}
 picture('r74-back-art.webp',0,0,cm.width,cm.height,'r74-back-art');
 const logoH=cm.logoHeight*25/28;picture('r73-cover-logo.webp',cm.centre-12.5,306-269-logoH,25,logoH,'r73-logo');
 line('The greatest adventure',42,246,'r74-back-title');
 line('is finding yourself.',43,230,'r74-back-title','#a84b39');
 const copy=['Explore the UK’s castles, cliffs, seaside towns and','busy stations. Find yourself, meet Ruby and Sidney,','and discover surprises in every picture.'];
 copy.forEach((t,i)=>line(t,23,210-i*11.5,'r74-back-copy','#23463f','R74 Body',400));
 line('Thirteen adventures. One very special explorer.',22,173.5,'r74-back-tag');
 return svg;
}
function render(page,variant,dest){
 const node=el('div','page-content '+page.kind);
 if(page.kind==='spread'){
  const d=manifest[page.id];if(!d)throw Error('Missing scene '+page.id);
  node.style.aspectRatio=d.frame[0]+'/'+d.frame[1];node.append(img(d.background,'bg'));
  if(d.atlas){const a=el('div','sprite-layer'),[x,y,w,h]=d.layerPct;
  Object.assign(a.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',backgroundImage:'url("'+d.atlas+'")'});
  const j=Number(variant.slice(1))-1;a.style.backgroundPosition=(j%5)*25+'% '+Math.floor(j/5)*50+'%';node.append(a);}
 }else if(page.kind==='cover'){
  node.classList.add('r73-board');node.append(coverBoard(variant));
 }else if(page.kind==='back'){
  node.classList.add('r73-board');node.append(backBoard());
 }else if(page.kind==='dedication'){
  const msg=dedication();node.append(el('h3',msg.length>90?'dedication-long':null,msg||'An adventure for '+safeName()),el('p',null,msg?'Can you find yourself, Ruby the robin and Sidney the snail?':'No dedication has been added. Your personal message will appear here if you choose one.'));
 }else if(page.kind==='map'){node.append(img(mapAsset,'map-image',mapLabel))}
 dest.replaceChildren(node);
}
function drawPageLabel(page){
 $('book-picture').dataset.kind=page.kind;
 $('page-label').replaceChildren(el('b',null,page.title),el('span',null,(index+1)+' of '+total));
 $('page-status').textContent=page.kind==='spread'?(manifest[page.id]?.status==='composition draft'?'Composition draft':'Artwork review'):page.status;
 $('mobile-page').textContent=page.short;$('prev').disabled=index===0;$('next').disabled=index===total-1;
 $('preview-stage').setAttribute('aria-label',page.kind==='cover'?'Personalised cover for '+safeName():page.title);
 $('preview-stage').style.width=(['cover','map','back'].includes(page.kind))?'74%':'100%';
 const draft=page.id==='causeway'&&causewayDraft;
 $('hint').hidden=page.kind!=='spread'||draft;$('hint').textContent=hintOpen?'Hide clue':'Give me a clue';
 $('challenge').textContent=draft?'Composition draft — the personalised explorer has not yet been drawn for this scene.':page.kind==='spread'?'Can you find '+safeName()+'? '+page.challenge:page.kind==='cover'?'Make it your own, then explore every page.':page.kind==='dedication'?'A message just for your little explorer.':page.kind==='back'?'Thirteen adventures. One very special explorer.':'Follow the adventure across the UK.';
 $('hint-text').hidden=!hintOpen||page.kind!=='spread';$('hint-text').textContent=page.clue||'';
 const discover=$('discover-more');discover.hidden=page.kind!=='spread'||draft||(page.id==='causeway'&&!ext.challenges);
 if(!discover.hidden){discover.open=false;$('discover-list').replaceChildren(...(page.id==='causeway'?ext.challenges:(window.GBA_CHALLENGES?.[page.id]||[])).map(q=>el('li',null,q)));}

}
function renderReviewProgress(){
 $('review-progress').max=total;$('review-progress').value=viewed.size;$('progress-label').textContent=viewed.size+' of '+total+' pages viewed';
 $('approve').disabled=causewayDraft||!ext.map||!ext.challenges||failed||pageLoading||viewed.size<total||!$('approve-check').checked||!validName();
 document.querySelectorAll('.thumb').forEach((b,j)=>{b.classList.toggle('viewed',viewed.has(pages[j].id));b.setAttribute('aria-pressed',String(j===index))});
}
function updateInputs(){
 $('portrait').src=selected+'.webp';$('portrait').alt=names[selected];$('mobile-portrait').src=selected+'.webp';$('chosen').textContent=names[selected];
 $('selected-name').textContent=safeName()+'’s adventure';$('mobile-name').textContent=safeName()+'’s adventure';
 $('dedication').placeholder=suggestion();$('dedication-count').textContent=[...$('dedication').value].length+'/180';
 $('name').setAttribute('aria-invalid',String(!validName()));$('name-help').textContent=validName()?'Accents, apostrophes and hyphens are welcome. No photos needed.':'Please enter a name before reviewing your book.';
 document.querySelectorAll('.option').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===selected)));
}
function resetApproval(){approval=null;$('approve-check').checked=false;$('approval-message').hidden=true;viewed.clear();renderReviewProgress()}
function prefetchNext(pageIndex){
 const next=pages[pageIndex+1];if(!next||next.kind!=='spread')return;
 const cb=()=>{try{needed(next,selected).forEach(s=>load(s).catch(()=>{}))}catch(_){}};
 if('requestIdleCallback'in window)requestIdleCallback(cb,{timeout:1800});else setTimeout(cb,500);
}
function show({changedPage=true}={}){
 const page=currentPage(),v=selected,token=++seq;
 if(changedPage)hintOpen=false;drawPageLabel(page);updateInputs();
 pageLoading=true;failed=false;$('book-picture').setAttribute('aria-busy','true');$('loading').hidden=false;renderReviewProgress();
 return Promise.resolve().then(()=>Promise.all([...needed(page,v).map(load),...(['cover','back'].includes(page.kind)?[document.fonts.load('700 80px "R73 Title"'),document.fonts.load('700 12px "R73 Tag"'),document.fonts.load('400 23px "R74 Body"')]:[])])).then(()=>{
  if(token!==seq)return;render(page,v,$('preview-stage'));$('loading').hidden=true;$('book-picture').setAttribute('aria-busy','false');pageLoading=false;
  if(validName())viewed.add(page.id);renderReviewProgress();prefetchNext(index);
 }).catch(()=>{
  if(token!==seq)return;pageLoading=false;failed=true;$('loading').hidden=true;$('book-picture').setAttribute('aria-busy','false');$('preview-stage').replaceChildren(el('p','asset-error','This artwork could not load. Please select the page again.'));renderReviewProgress();
 });
}
function go(i,{scroll=false}={}){
 index=Math.max(0,Math.min(total-1,i));show();const t=document.querySelectorAll('.thumb')[index];
 if(t){const strip=$('page-thumbs');strip.scrollLeft+=t.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-t.clientWidth)/2;}
 if(scroll)$('preview').scrollIntoView({block:'start',behavior:'smooth'});
}
for(const[group,opts]of looks){
 const sec=el('div','group'),head=el('h3',null,group+' skin tone'),grid=el('div','options');sec.append(head,grid);
 for(const[id,label]of opts){
  const b=el('button','option');b.type='button';b.dataset.look=id;b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',group+' skin tone, '+label);
  const im=img(id+'.webp','');im.loading='lazy';b.append(im,el('span',null,label));b.addEventListener('click',()=>{if(selected!==id){selected=id;resetApproval();show({changedPage:false})}});grid.append(b);
 }$('groups').append(sec);
}
pages.forEach((p,i)=>{
 const b=el('button','thumb');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','Page '+(i+1)+': '+p.short);
 if(p.kind==='spread'){const im=el('span','thumb-image'),j=legacyThumbOrder.indexOf(p.id);if(p.id==='causeway'||manifest[p.id]?.thumb){im.style.backgroundImage='url('+(manifest[p.id].thumb||causeway.background)+')'; im.style.backgroundSize='100% 100%';}else im.style.backgroundPosition=(j/11*100)+'% 0';b.append(im)}
 else b.append(el('span','thumb-image thumb-icon',p.kind==='cover'?'★':p.kind==='dedication'?'♡':p.kind==='back'?'▣':'⌖'));
 b.append(el('span','thumb-num',String(i+1)),el('span',null,p.short));b.addEventListener('click',()=>go(i));$('page-thumbs').append(b);
});
for(const page of pages.filter(p=>p.kind==='spread')){
 const a=el('article','fact'),icon=el('span','fact-thumb'),j=legacyThumbOrder.indexOf(page.id);if(page.id==='causeway'||manifest[page.id]?.thumb){icon.style.backgroundImage='url('+(manifest[page.id].thumb||causeway.background)+')';icon.style.backgroundSize='100% 100%';}else icon.style.backgroundPosition=(j/11*100)+'% 0';
 const wrap=el('div');wrap.append(el('h3',null,(page.mapPlace?.number||spreadPages.indexOf(page)+1)+' · '+page.site),el('p',null,page.fact));
 const status=manifest[page.id]?.status==='composition draft'?'Composition draft':'Artwork review';
 wrap.append(el('span','fact-state',status));
 if(page.hunt){wrap.append(el('p','hunt-note',page.hunt));}const jump=el('button','fact-jump','Explore this scene ↗');jump.type='button';jump.addEventListener('click',()=>go(pages.indexOf(page),{scroll:true}));wrap.append(jump);
 if(page.source){const l=el('a',null,'Learn more ↗');l.href=page.source;l.target='_blank';l.rel='noopener noreferrer';wrap.append(l)}
 a.append(icon,wrap);$('facts').append(a);
}
for(const place of mapData.places){
 const p=spreadPages.find(q=>q.id===placeScene(place.id));if(!p)continue;
 const b=el('button','map-stop',place.number+' · '+p.short);b.type='button';b.setAttribute('aria-label','Map stop '+place.number+': '+place.map_name);
 b.addEventListener('click',()=>go(pages.indexOf(p),{scroll:true}));$('map-stops').append(b);
}
$('prev').addEventListener('click',()=>go(index-1));$('next').addEventListener('click',()=>go(index+1));
$('hint').addEventListener('click',()=>{hintOpen=!hintOpen;$('hint-text').hidden=!hintOpen;$('hint').textContent=hintOpen?'Hide clue':'Give me a clue'});
$('name').addEventListener('input',()=>{if(dedicationMode==='suggested')$('dedication').value=suggestion().slice(0,180);resetApproval();show({changedPage:false})});
$('dedication').addEventListener('input',()=>{dedicationMode=$('dedication').value.trim()?'manual':'blank';resetApproval();show({changedPage:false})});
$('suggest').addEventListener('click',()=>{dedicationMode='suggested';$('dedication').value=suggestion().slice(0,180);resetApproval();go(1)});
$('clear-dedication').addEventListener('click',()=>{dedicationMode='blank';$('dedication').value='';resetApproval();go(1)});
$('start-review').addEventListener('click',()=>go(0,{scroll:true}));
$('approve-check').addEventListener('change',renderReviewProgress);
$('approve').addEventListener('click',()=>{
 if($('approve').disabled)return;approval={name:safeName(),appearance:selected,dedication:dedication(),scenes:pages.map(p=>p.id),approvedAt:new Date().toISOString()};
 $('approval-message').textContent='Review preview approved for '+approval.name+'. This is only a session demonstration; nothing has been purchased, stored or sent to print. Changing any choice resets this approval.';$('approval-message').hidden=false;
});
function setZoom(z){
 zoom=Math.max(1,Math.min(4,z));$('zoom').value=zoom;const stage=$('large-stage'),scroll=$('large-scroll'),oldW=stage.offsetWidth,page=viewerPage;if(!page)return;
 const baseWidth=(['cover','map','back'].includes(page.kind))?Math.min(scroll.clientWidth,Math.max(200,scroll.clientHeight-8)):scroll.clientWidth,centre=(scroll.scrollLeft+scroll.clientWidth/2)/(oldW||1);
 stage.style.width=(baseWidth*zoom)+'px';stage.style.marginInline=baseWidth*zoom<scroll.clientWidth?'auto':'0';scroll.scrollLeft=zoom===1?0:Math.max(0,centre*stage.offsetWidth-scroll.clientWidth/2);
}
async function openViewer(page=currentPage()){
 try{await Promise.all([...needed(page,selected).map(load),...(['cover','back'].includes(page.kind)?[document.fonts.load('700 80px "R73 Title"'),document.fonts.load('700 12px "R73 Tag"'),document.fonts.load('400 23px "R74 Body"')]:[])]);viewerPage=page;$('viewer-title').textContent=page.title;render(page,selected,$('large-stage'));
 if(!$('viewer').open){$('viewer').showModal();document.body.style.overflow='hidden'}$('large-scroll').scrollTop=0;setZoom(1);
 }catch(e){$('challenge').textContent='The full picture could not load. Please retry.'}
}
$('open').addEventListener('click',()=>openViewer());$('open-map').addEventListener('click',()=>openViewer(pages[2]));
$('close').addEventListener('click',()=>$('viewer').close());$('viewer').addEventListener('close',()=>{document.body.style.overflow='';viewerPage=null});
$('zoom').addEventListener('input',()=>setZoom(Number($('zoom').value)));$('reset').addEventListener('click',()=>{setZoom(1);$('large-scroll').scrollTop=0});
$('zoom-in').addEventListener('click',()=>setZoom(zoom+.5));$('zoom-out').addEventListener('click',()=>setZoom(zoom-.5));
let pinchStart=0,pinchZoom=1;
$('large-scroll').addEventListener('touchstart',e=>{if(e.touches.length===2){pinchStart=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);pinchZoom=zoom}},{passive:true});
$('large-scroll').addEventListener('touchmove',e=>{if(e.touches.length===2&&pinchStart){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);setZoom(pinchZoom*d/pinchStart)}},{passive:false});
$('large-scroll').addEventListener('touchend',()=>{pinchStart=0},{passive:true});
let swipeX=0,swipeY=0;
$('book-picture').addEventListener('touchstart',e=>{if(e.touches.length===1){swipeX=e.touches[0].clientX;swipeY=e.touches[0].clientY}},{passive:true});
$('book-picture').addEventListener('touchend',e=>{if(e.changedTouches.length===1){const dx=e.changedTouches[0].clientX-swipeX,dy=e.changedTouches[0].clientY-swipeY;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)go(index+(dx<0?1:-1))}},{passive:true});
if('IntersectionObserver'in window){new IntersectionObserver(entries=>{$('mobile-bar').classList.toggle('visible',!entries[0].isIntersecting)},{threshold:.06}).observe($('book-picture'))}
$('mobile-show').addEventListener('click',()=>$('preview').scrollIntoView({block:'start',behavior:'smooth'}));
window.addEventListener('resize',()=>{if($('viewer').open)setZoom(zoom)});
show();
})();

/* Local bilingual retrieval assistant. Fits a TF-IDF nearest-neighbour index to the supplied catalogue.
   Filter prices and table spans deterministically. No remote chat service, tracking of text or API key. */
(()=>{
  'use strict';
  const helper=document.querySelector('.helper');if(!helper||!window.elegancTools)return;
  const {make,showSaved,money,track}=window.elegancTools,items=window.elegancItems;
  const $=s=>helper.querySelector(s),input=$('#need'),answer=$('.helper-answer'),reply=$('.answer-intro'),grid=$('.mini-grid'),tools=$('.helper-links');
  const terms={
    seating:'seating seat chair ergonomic desk mesh swivel visitor chair office task back support castor chair',
    electric:'sit stand standing motor electric adjustable frame lifting base height dual motor table base',
    training:'training classroom student school benches coaching institute college learner lecture lab',
    meeting:'meeting huddle boardroom conference meeting table conference room discussion',
    workstations:'workstation workstations desk bench modular linear office shared team employee pod seater desktop desk workstation',
    storage:'storage cabinet cupboard drawer file files shelf archive lock records books shelving',
    desks:'director boss cabin manager executive table return private office desk manager',
    legs:'table leg hardware spare pedestal base pillar parts stand support metal leg',
    power:'desktop power socket cable management hardware wiring data box connector port electric supply socket',
    fittings:'hardware fitting mounting clip support bracket peg glass screen divider partition',
    occasional:'side centre table coffee sofa reception waiting lounge breakout nesting end',
    stools:'cafe counter breakfast stool cafeteria bar canteen'
  };
  const extra={CI07:'task breathable e898 ergo mesh staff chair budget affordable cheap low mesh',CI15:'executive mesh task cabin chair manager',CI24:'matrix headrest adjustable high back lumbar support mesh head rest',CI02:'spine snake cable riser management wire flexible 760',CI14:'popup pop box hdmi usb vga audio phone video rj45 rj11 socket',CI22:'sliding data usb hdmi telephone',CI01:'power socket outlet ethernet lan network gromat grommet',CI11:'clip acrylic glass divider partition clamp',CI13:'flap cover soft close cable brush lid 450',CI16:'flap cover soft close cable brush lid 400',CI23:'tapered black metal',CI21:'wheels mobile folding training',CI17:'zinc bracket partition 175',CI04:'square ss 450',CI20:'round ss 400',CI06:'double pillar ss',CI03:'single white 1000 1400 80 kg',CI18:'dual white 1200 1800 150 kg',CI09:'wide heavy 2200 150 kg',WS6:'six 6 bench team shared long',WS9:'four 4 pod cluster',WS14:'2 two seater',MT4:'large boardroom 12 seater',MT11:'small round',MT2:'wire conference cable ready',CT6:'custom director boss table',TR1:'paired student classroom desk',cabinet:'low cupboard',chair:'office mesh task chair'};
  const dict=[[/kursi\w*|chair[s]?/gu,' chair '],[/employees|persons|people|staff members|seats/gu,' seater ']];
  const groupAliases={chair:'seating',electric:'electric',seater:'workstations',socket:'power',leg:'legs',cable:'power',cabinet:'storage',training:'training',meeting:'meeting',cabin:'desks',stool:'stools',clip:'fittings',coffee:'occasional'};
  const skip=new Set('a of for as my in on need hello an they your us is buy quote with i at our use want please or and you can supply me am office show find would like get price what looking furniture each under upto below rs inr budget per cheapest up to the how do we can that by place come have'.split(' '));
  const parse=text=>text.toLowerCase().replace(/,/g,'').replace(/(\d+(?:\.\d+)?)\s*k\b/g,(_,n)=>String(Math.round(Number(n)*1000))).replace(/(\d)mm\b/g,'$1 mm');
  const normalize=s=>dict.reduce((v,[a,b])=>v.replace(a,b),parse(s));
  const termsOf=text=>normalize(text).replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).map(w=>w.replace(/s$/g,'')).filter(w=>w&&!skip.has(w));
  const docs={},frequency=new Map(),keys=Object.keys(items);
  for(const id of keys){
    const v=items[id],termsIn=termsOf(v.n+' '+v.n+' '+v.s+' '+terms[v.c]+' '+(extra[id]||''));
    docs[id]=termsIn;new Set(termsIn).forEach(t=>frequency.set(t,(frequency.get(t)||0)+1));
  }
  const vec=tokens=>{
    const counts=new Map();for(const t of tokens)if(frequency.has(t))counts.set(t,(counts.get(t)||0)+1);
    let squares=0;counts.forEach((f,t)=>{const val=(1+Math.log(f))*(1+Math.log((keys.length+1)/(frequency.get(t)+1)));counts.set(t,val);squares+=val*val;});
    counts.forEach((v,t)=>counts.set(t,v/Math.sqrt(squares)));return counts;
  };
  const vectors=Object.fromEntries(keys.map(k=>[k,vec(docs[k])]));
  function card(id){
    const v=items[id],a=make('article',null,'mini-card'+(v.p?' is-store':''));a.dataset.model=id;
    const d=make('a',null,'mini-hit'),photo=make('div',null,'mini-pic'),image=make('img',null);
    image.src=v.im;image.alt=v.n;image.width=360;image.height=305;photo.append(image);d.href=v.s+'.html';
    const meta=make('div',v.r,'mini-meta'),title=make('h3',v.n),detail=make('div',v.p?money(v.p):'Price on request','mini-detail');
    const copy=document.querySelector('.shelf .mini-detail .ic');if(copy)detail.append(copy.cloneNode(true));d.append(photo,meta,title,detail);a.append(d);
    const btn=make('button',null,'save-item save-pin');btn.type='button';btn.dataset.save=id;btn.dataset.default='Shortlist';btn.append(document.querySelector('.save-nav svg').cloneNode(true),make('span','Shortlist'));a.append(btn);grid.append(a);
  }
  const link=(href,label)=>{const a=make('a',label+' →','underlink');a.href=href;if(href.startsWith('quote'))a.dataset.track='quote_click';tools.append(a);};
  const sample=[...helper.querySelectorAll('.helper-ideas button')];
  function respond(){
    const raw=input.value.trim();if(!raw){input.focus();return;}
    answer.hidden=false;tools.replaceChildren();grid.replaceChildren();
    const s=normalize(raw).replace(/\s+/g,' ').trim();answer.lang='en-IN';
    const quote='quote.html';
    const finish=(text,ids,topic,href,label)=>{
      reply.textContent=text;ids.forEach(id=>card(id));showSaved(grid);link(href,label);if(!href.startsWith('quote'))link(quote,'Ask Eleganc');
      track('finder_result',{item_category:topic});reply.focus({preventScroll:true});reply.scrollIntoView({block:'nearest'});
    };
    if(/repair|broken|fix |not working|damage|wheel replacement|castor replacement/.test(s))return finish('For a repair, start with a photo of the whole item and one close-up of the damaged part. Include the city, quantity and any label. We’ll check whether a replacement part is available.',[],'repairs','office-furniture-repair.html','Repair checklist');
    if(/address|visit|direction|location|showroom|contact|shop timing/.test(s))return finish('First Floor, G-25, Block G, Industrial Area, Surajpur Site 4, Greater Noida 201308. Look for EMSPL Chairs on the map. Please call +91 72900 58355 before visiting.',[],'visit','contact.html#location','Open map');
    if(/finish|laminate|colou?r|palette/.test(s)&&!/chair/.test(s))return finish('Compare a worktop, frame and optional screen together. Request a physical sample for the final colour match.',['CT6','WS6','WS8'],'materials','materials-and-finishes.html','Choose a finish');
    const id=keys.find(k=>s.replace(/[^a-z0-9]/g,'').includes(items[k].r.toLowerCase().replace('-',''))&&new RegExp('(^|[^a-z0-9])'+items[k].r.toLowerCase().replace('-','[- ]?')+'(?![0-9])').test(s));
    if(id)return finish('This matches your catalogue reference. Open the product to check the photograph and specification.',[id],'reference',items[id].s+'.html','See product');
    let group=null;const force=[],measure=Number((s.match(/(\d{3,4})\s*mm\b/)||[])[1]);
    const budget=Number((s.match(/(?:under|below|up to|upto|within|max(?:imum)?|budget(?: of)?|less than|₹|rs\.?|inr)\s*(?:₹|rs\.?|inr)?\s*(\d{1,8})\b/i)||[])[1]);
    const quantity=Number((s.match(/\b(\d{1,4})\s*(?:office |task |mesh )?chair\b/)||[])[1]);
    if(/grom|socket|cable|hdmi|wire|pop.?up|lan\b|riser|flip.?up|port\b/.test(s))group='power';
    else if(/shelf support|clamp|mount|bracket|clip|peg/.test(s))group='fittings';
    else if(/partition|divider|privacy screen/.test(s))return finish('For a screen, send the visible height above the worktop, panel thickness and a picture of its mounting edge. These are two fittings and one example layout.',['CI11','CI17','WS10'],'screens','workstation-partitions.html','Compare partitions');
    else if(/chair|e[- ]?898|headrest|lumbar|back support|mesh|seating/.test(s))group='seating';
    else if(/motor|height adjustable|electric|standing|sit[- ]?stand|lift/.test(s)||(/frame/.test(s)&&measure>=1000))group='electric';
    else if(/leg|pillar|base|pedestal|castor/.test(s))group='legs';
    else if(/coffee|nesting|side table|lounge|centre table|sofa/.test(s))group='occasional';
    else if(/school|training|student|classroom|college|lecture/.test(s))group='training';
    else if(/meeting|boardroom|conference|huddle|discussion|(?:\d+) seater.*table/.test(s))group='meeting';
    else if(/cabin\b|director|executive|manager|boss/.test(s))group='desks';
    else if(/drawer|cabinet|storage|cupboard|shelv/.test(s))group='storage';
    else if(/workstation|desk|bench|pod|modular|seater|person|team|setup/.test(s))group='workstations';
    else if(/hardware|parts/.test(s))return finish('Browse desk power, cable management, bases and screen fittings. For an existing desk, measure the current part first.',['CI14','CI04','CI11'],'hardware','desk-hardware.html','All hardware');
    const words=termsOf(s);if(!group)group=groupAliases[words.find(w=>groupAliases[w])];const q=vec(words);
    const bodyWords=s.replace(/\b\d+\s*mm\b/g,'');
    if(group==='workstations'){
      if(/\b(6|six)\b/.test(bodyWords))force.push('WS6','WS8');
      else if(/\b(4|four)\b/.test(bodyWords))force.push('WS9','WS10');
      else if(/\b(2|two)\b/.test(bodyWords))force.push('WS14');
    }
    if(group==='seating'){
      if(/high[- ]?back|headrest|lumbar|matrix/.test(s))force.push('CI24');
      else if(/executive/.test(s))force.push('CI15');else if(/mesh|cheap|budget|affordable|task/.test(s))force.push('CI07');
      if(!force.length&&!/visitor|stool|conference/.test(s))force.push('CI07','CI15','CI24');
    }
    const widthRange={CI03:[1000,1400],CI09:[1200,2200],CI18:[1200,1800]};
    const ranked=keys.flatMap(k=>{
      const d=items[k];if(group&&group!==d.c)return [];
      if(budget&&(!d.p||d.p>budget))return [];
      if(d.c==='electric'&&measure&&(measure<widthRange[k][0]||measure>widthRange[k][1]))return [];
      let score=0;q.forEach((w,t)=>score+=(vectors[k].get(t)||0)*w);
      if(force.includes(k))score+=9-force.indexOf(k);if(!group&&score<.12)return [];
      if(group==='electric'&&score<.08)score=.08;return [{k,score}];
    }).sort((a,b)=>b.score-a.score);
    const top=ranked.slice(0,3).map(x=>x.k);
    if(!top.length){
      const noMatch=(budget||measure)?'No published option matches all of those limits. Custom items have no list price. Share your constraints for an individual quote.':'I couldn’t match that request. Try a product name, a reference such as WS-09 or a phrase like “mesh chair”.';
      return finish(noMatch,[],'no_match','portfolio.html','See the gallery');
    }
    const topic=group||items[top[0]].c;
    const rules={
      electric:['These frames are sold without tops. Check top width, combined load and cable travel.','height-adjustable-desk-frames','Compare lift ranges'],
      seating:['Start with the chair at your own desk. Check armrest clearance and whether your feet reach the floor.','office-chair-buying-checklist','Chair trial checklist'],
      workstations:['Compare a linear run with separate desk pods. Confirm the space for people, chairs and cables on your floor plan.','office-planner','Plan seat counts'],
      meeting:['Room width, seat spacing and the door swing matter as much as the number of chairs.','conference-table-size-guide','Check room fit'],
      power:['Check the exact ports and the cut-out template before choosing a box or cover.','desk-hardware','All desk fittings'],
      training:['Count places per table and leave an aisle for the instructor.','school-and-college-furniture','Classroom planning']
    };
    const rule=rules[topic]||(['legs','fittings'].includes(topic)?['Match the part and mounting pattern, not just its finish.','desk-hardware','All hardware']:['These are the closest catalogue references. Confirm the dimensions and finish before ordering.','portfolio','See all designs']);
    let text=rule[0];if(budget)text+=' Filter: up to '+money(budget)+' per item.';
    if(quantity&&items[top[0]].p&&quantity!==budget)text+=' Example: '+quantity+' × '+items[top[0]].r+' = '+money(items[top[0]].p*quantity)+' at the dated price.';
    finish(text,top,topic,rule[1]+'.html',rule[2]);
    if(quantity&&quantity!==budget)link('shortlist.html?items='+top[0]+'.'+quantity,'List '+quantity+' × '+items[top[0]].r);
  }
  sample.forEach(button=>button.addEventListener('click',()=>{input.value=button.textContent;respond();}));
  $('#ask-stock').addEventListener('submit',ev=>{ev.preventDefault();respond();});
})();

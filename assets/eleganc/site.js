/* Progressive enhancement. The navigation, collections, contact details and form exist in HTML. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const page = document.body.dataset.page;
  const pageURL = new URL(location.href);
  const params = pageURL.searchParams;
  const checkMode = page==='quote' && params.get('check')==='form';
  const isMain = /^(www\.)?officemodularfurniture\.com$/.test(location.hostname);
  const hosted = isMain || location.hostname.endsWith('.netlify.app');
  const clean = text => String(text || '').replace(/[\x00-\x1f\x7f]/g, ' ').trim();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const email = 'emsplnoida@gmail.com';
  const footerYear = $('[data-year]');
  if (footerYear) footerYear.textContent = Math.max(2026, new Date().getFullYear());

  // Only load the existing measurement property on the production domain. No form values are used in events.
  const analyticsId = 'G-D1766NRYNX';
  const limited = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const preference = () => {try {return localStorage.getItem('eleganc:analytics') !== 'off';} catch {return false;}};
  const identifyPage = () => (location.origin + location.pathname);
  let active = false;
  function gtag(){(window.dataLayer = window.dataLayer || []).push(arguments);}
  function startAnalytics(){
    if (checkMode || !isMain || active || limited || !preference()) return;
    active = true;
    window['ga-disable-' + analyticsId] = false;
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', analyticsId, {page_location: identifyPage(), page_referrer:(()=>{try{const r=new URL(document.referrer);return r.origin+r.pathname;}catch{return '';}})(), allow_google_signals:false, allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    script.async = true;
    document.head.append(script);
  }
  function track(action, details={}){
    if (active && preference() && !limited) gtag('event',action,{site_section:page, page_location:identifyPage(),...details});
  }
  startAnalytics();
  document.addEventListener('click',ev=>{const el=ev.target.closest('[data-track]'); if(el){const tag=el.closest('[data-product]')?.dataset.product||el.closest('[data-design]')?.dataset.design;track(el.dataset.track,{location_group:el.closest('.dock')?'quick_contact':el.closest('.mast')?'header':el.closest('.foot')?'footer':'content',...(tag&&window.elegancItems?.[tag]?{design_ref:window.elegancItems[tag].r}:{})});}});
  const prefButton = $('#analytics-pref');
  if(prefButton){
    const displayPref = () => {
      prefButton.hidden = limited;
      prefButton.textContent = (preference() ? 'Turn off' : 'Turn on')+' analytics in this browser';
      $('#pref-state').textContent = limited ? 'Analytics are off because of your browser settings.' : (preference()?'Analytics are allowed on the main website.':'Analytics are turned off in this browser.');
    };
    prefButton.addEventListener('click',()=>{
      try {
        const next = !preference();localStorage.setItem('eleganc:analytics',next?'on':'off');
        window['ga-disable-'+analyticsId] = !next;
        if(next) startAnalytics();
        displayPref();
      } catch {$('#pref-state').textContent='Your browser blocks storage. Analytics are disabled.';}
    });
    displayPref();
  }

  // Masthead, mobile menu and products disclosure.
  const menu = $('#primary'), toggle = $('.menu-toggle'), products = $('.dropdown');
  function showMenu(open){
    toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    menu.classList.toggle('open',open);if(!open) products.open=false;
  }
  toggle.addEventListener('click',event=>{
    const opening = !menu.classList.contains('open');showMenu(opening);
    if(opening && event.detail===0) $('a',menu).focus({preventScroll:true});
  });
  document.addEventListener('click',ev=>{
    if(!products.contains(ev.target)) products.open=false;
    if(!ev.target.closest('.mast') || ev.target.closest('.nav-list a'))showMenu(false);
  });
  document.addEventListener('focusin',ev=>{
    if(!products.contains(ev.target))products.open=false;
    if(!ev.target.closest('.mast'))showMenu(false);
  });
  document.addEventListener('keydown',ev=>{
    if(ev.key!=='Escape')return;
    if(products.open){products.open=false;$('summary',products).focus();}
    else if(menu.classList.contains('open')){showMenu(false);toggle.focus();}
  });
  matchMedia('(max-width:920px)').addEventListener('change',()=>showMenu(false));
  $$('.back-top').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();window.scrollTo({top:0,behavior:reduced?'instant':'smooth'});$('.wordmark').focus({preventScroll:true});}));

  async function copyText(value,output,done='Copied.'){
    let success=false;
    if(navigator.clipboard && navigator.clipboard.writeText){try{await navigator.clipboard.writeText(value);success=true;}catch{}}
    if(!success){
      const temp = document.createElement('textarea');temp.value=value;temp.style.cssText='position:fixed;top:0;left:0;opacity:0';
      const previous = document.activeElement; (document.querySelector('dialog[open]')||document.body).append(temp);temp.select();
      try{success=document.execCommand('copy');}catch{}temp.remove();previous?.focus({preventScroll:true});
    }
    output.textContent=success?done:'Select and copy: '+value;
  }

  const extraSearch={"CI07":"chair chairs seat e898 mesh task E-898 Breathable mesh Workstations and home offices","CI15":"chair chairs seat executive cabin Cabins and meeting rooms Contoured mesh, as pictured Swivel chair on castors","CI24":"chair chairs seat matrix adjustable lumbar headrest High back with mesh Adjustable, as pictured Five prongs · confirm finish","CI14":"socket hdmi rj45 rj11 data usb vga audio 2 universal sockets HDMI, USB, VGA and audio RJ45 and RJ11 Box without cables","CI02":"cable snake management spine 760 mm Oval, flexible sections Desk-to-floor cable routing","CI22":"power usb hdmi telephone port Double sliding doors 2 universal sockets HDMI, USB, voice and telephone","CI01":"gromat ethernet cable network outlet 1 universal outlet 1 LAN port Silver-grey","CI11":"glass acrylic clip white zinc partition Workstation screens Top mounted White","CI17":"bracket 4 mm zinc 175 mm 4 mm Zinc alloy","CI03":"730 1180 1000 1400 80 kg motor electric white 1,000 1,400 mm 730 1,180 mm 80 kg maximum Up to 22 mm/s 1 · frame only","CI09":"730 1180 1200 2200 150 kg motor heavy electric dual 1,200 2,200 mm 730 1,180 mm 150 kg maximum Up to 35 mm/s 2 · frame only","CI18":"730 1180 1200 1800 150 kg motor electric white 1,200 1,800 mm 730 1,180 mm 150 kg maximum Up to 35 mm/s 2 · frame only","WS6":"6 seater 6-seat bench workstation","WS9":"4 seater 4-seat desk workstation","CI13":"flap wire brush alloy 450 mm Soft close Brush strip","CI16":"flap wire brush alloy 400 mm Soft close Alloy with brush strip","CI04":" 450 × 450 mm 725 mm Single stainless steel pillar","CI06":" 400 × 700 mm 725 mm Twin stainless steel pillars","CI20":" 400 mm diameter 725 mm Stainless steel","CI12":" 500 mm diameter Mild steel Powder coated","CI05":" 725 mm Black with electroplating Table side support","CI08":" 725 mm Table sides Leg only · confirm pack size","CI19":" Tapered Aluminium section Black with contrasting foot","CI23":" Single tapered leg Metal Black","CI21":" 1,120 × 280 × 725 mm Iron Quiet-running wheels","CI10":" 12.5 mm Clear plastic Shelving and partitions"};
  // Saved items are deliberately limited to known catalogue keys and positive quantities.
  const catalog=window.elegancItems||Object.freeze({});
  const knows=key=>Object.prototype.hasOwnProperty.call(catalog,key);
  const publicRoot='https://officemodularfurniture.com/';
  const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n);
  const waLink=t=>'https://wa.me/917290058355?text='+encodeURIComponent(t);
  const make=(tag,text,css='')=>{const el=document.createElement(tag);if(text!==null)el.textContent=text;if(css)el.className=css;return el;};
  const parseLines=raw=>{
    const rows={};String(raw||'').slice(0,2200).split(',').slice(0,120).forEach(part=>{
      const x=/^([a-zA-Z][a-zA-Z0-9-]{0,14})\.([1-9][0-9]{0,3})$/.exec(part);
      if(x&&knows(x[1]))rows[x[1]]=Number(x[2]);
    });return rows;
  };
  const pack=lines=>Object.entries(lines).map(([k,n])=>k+'.'+n).join(',');
  const note=lines=>Object.entries(lines).map(([k,n])=>n+' × '+catalog[k].r+' — '+catalog[k].n).join('\n');
  const stateKey='eleganc:shortlist:4';
  const viewList=lines=>publicRoot+'shortlist?items='+pack(lines);
  function basketWa(lines){
    const brief='Hello Eleganc, please send me a quote for the following items:\n';
    const full=brief+note(lines)+'\n\n'+viewList(lines);
    return waLink(full).length<1900?waLink(full):waLink('Hello Eleganc, please quote my '+Object.keys(lines).length+' selected designs, with the quantities in this list:\n'+viewList(lines));
  }
  const unitMsg=k=>'Hello Eleganc, please quote '+catalog[k].r+' — '+catalog[k].n+'.\n'+publicRoot+catalog[k].s;
  const storeOK=()=>{try{const k=stateKey+':available';localStorage.setItem(k,'1');localStorage.removeItem(k);return true;}catch{return false;}};
  let persists=storeOK();
  function readList(){try{if(persists)return parseLines(localStorage.getItem(stateKey));}catch{persists=false;}return parseLines(new URL(location.href).searchParams.get('basket'));}
  let saved=readList();
  const announce=$('.saved-feedback');let hideFeedback;
  function feedback(text){
    clearTimeout(hideFeedback);$('span',announce).textContent=text;announce.hidden=false;
    hideFeedback=setTimeout(()=>{if(!announce.matches(':focus-within'))announce.hidden=true;},3700);
  }
  function showSaved(root=document){
    const length=Object.keys(saved).length;
    $$('[data-count]',root).forEach(x=>{x.textContent=length;x.hidden=!length;x.parentNode.setAttribute('aria-label','Shortlist, '+length+(length===1?' design':' designs'));});
    $$('button[data-save]',root).forEach(btn=>{
      const k=btn.dataset.save;if(!knows(k))return;
      const yes=!!saved[k];btn.setAttribute('aria-pressed',String(yes));
      btn.setAttribute('aria-label',(yes?'Remove from shortlist: ':'Shortlist: ')+catalog[k].n);
      btn.title=yes?'Remove from shortlist':'Add to shortlist';
      $('span',btn).textContent=yes?'Saved':btn.dataset.default;
    });
  }
  function writeList(){
    if(persists){try{if(pack(saved))localStorage.setItem(stateKey,pack(saved));else localStorage.removeItem(stateKey);}catch{persists=false;}}
    if(!persists){try{const u=new URL(location.href);if(pack(saved))u.searchParams.set('basket',pack(saved));else u.searchParams.delete('basket');history.replaceState(null,'',u);}catch{}}
    showSaved();
  }
  document.addEventListener('click',ev=>{
    const btn=ev.target.closest('button[data-save]');
    if(btn&&knows(btn.dataset.save)){
      const k=btn.dataset.save,has=!!saved[k];if(has)delete saved[k];else saved[k]=1;
      writeList();track(has?'shortlist_remove':'shortlist_add',{design_ref:catalog[k].r,item_category:catalog[k].c});
      const detail=btn.closest('#lightbox');
      if(detail){const status=$('.copy-msg',detail);status.textContent=has?'Removed from shortlist.':'Saved. ';if(!has){const link=make('a','View shortlist →');link.href='shortlist.html';status.append(link);}}
      else if(page!=='shortlist')feedback(catalog[k].r+(has?' removed':' saved'));
      else if(typeof updateSavedPage==='function')updateSavedPage();
    }
    // Only a blocked-storage browser needs this transient, non-personal link state.
    const a=ev.target.closest('a[href]');
    if(a&&!persists&&!a.hasAttribute('download')&&!ev.defaultPrevented){
      try{const dest=new URL(a.href);if(dest.origin===location.origin&&/\.html$|^\/[a-z0-9-]*$/i.test(dest.pathname)&&!a.getAttribute('href').startsWith('#')){
        if(pack(saved))dest.searchParams.set('basket',pack(saved));else dest.searchParams.delete('basket');a.href=dest.href;
      }}catch{}
    }
  });
  let updateSavedPage;
  const syncLists=()=>{saved=readList();showSaved();if(updateSavedPage)updateSavedPage();};
  window.addEventListener('storage',e=>{if(e.key===stateKey||e.key===null)syncLists();});
  window.addEventListener('pageshow',ev=>{if(ev.persisted)syncLists();});showSaved();

  const sheet=$('#picklist');
  if(sheet){
    let guest=params.has('items')&&pack(parseLines(params.get('items')))!==pack(saved);
    let current=guest?parseLines(params.get('items')):saved;
    if(!pack(current)&&guest){guest=false;current=saved;$('#list-message').textContent='That link has no recognised products. Showing your own list.';}
    const rows=$('#list-rows'),fail=$('#list-message'),status=$('#share-state'),send=$('#request-list');
    const resetAddress=()=>{try{const u=new URL(location.href);if(guest&&pack(current))u.searchParams.set('items',pack(current));else u.searchParams.delete('items');history.replaceState(null,'',u);}catch{}};
    function remember(){
      // Removing every line of an imported copy must never offer to overwrite the saved list with an empty one.
      if(guest&&!pack(current)){guest=false;current=saved;}
      else if(!guest){saved=current;writeList();}
      resetAddress();
    }
    function paintTotals(){
      status.textContent='';const keys=Object.keys(current);const has=!!keys.length;
      $('#empty-list').hidden=has;$('#list-filled').hidden=!has;$('#import-list').hidden=!guest;
      $('#merge-import').hidden=!pack(saved);$('#line-count').textContent=keys.length+(keys.length===1?' design':' designs');
      const prices=$('.basket-prices');prices.replaceChildren();
      let custom=0,priced=0,total=0,pieces=0;
      for(const k of keys){const cost=catalog[k].p;pieces+=current[k];if(cost){total+=cost*current[k];priced++;}else custom++;}
      const add=(a,b)=>{const row=make('div',null);row.append(make('span',a),make('strong',b));prices.append(row);};
      add('Total quantity',pieces);
      if(custom)add('Made-to-order designs',custom);
      if(priced)add((custom?'Priced items only':'Reference subtotal'),money(total));
      $('.price-caveat').textContent=priced? (custom?'Excludes all made-to-order items. ':'')+'Based on ChairsIndia prices checked 14 Dec 2026, before any adjustments for options, quantity, tax, freight or fitting. Not a final quote.':'Custom work is priced after checking sizes, finishes, quantities and site requirements.';
      $('.storage-note').textContent=(guest?'This copy isn’t saved yet. ':persists?'Saved in this browser. ':'Browser storage is off. Save the list link to return. ')+'Shared links contain only product references and quantities.';
      send.href='quote.html?items='+pack(current);
      const original=$('#whatsapp-list').href=has?basketWa(current):waLink('Hello Eleganc, I have a furniture enquiry.');
      $('[data-dock-wa]').href=original;
    }
    function editQty(k,n,el){
      const next=Math.max(1,Math.min(9999,n));current[k]=next;el.value=next;
      const cost=catalog[k].p;const line=el.closest('.pick-row');
      $('p',line).textContent=cost?money(cost)+' each · '+money(cost*next):'Price on request';
      $$('[data-step-by]',line).forEach(btn=>btn.disabled=btn.dataset.stepBy==='-1'?next===1:next===9999);
    }
    function draw(){
      rows.replaceChildren();$('#confirm-clear').hidden=true;paintTotals();
      for(const [k,n] of Object.entries(current)){
        const model=catalog[k],el=$('#pick-template').content.firstElementChild.cloneNode(true);
        el.dataset.line=k;const img=$('img',el);img.src=model.im;img.loading='lazy';img.alt=model.n;
        $$('a',el).forEach(a=>a.href=model.s+'.html');$('.row-main span',el).textContent=model.r;$('h3 a',el).textContent=model.n;
        const field=$('input',el);field.setAttribute('aria-label','Quantity for '+model.n);
        editQty(k,n,field);
        const input=()=>{if(field.checkValidity()&&Number.isInteger(field.valueAsNumber)){editQty(k,field.valueAsNumber,field);remember();paintTotals();fail.textContent='';}else fail.textContent='Use a whole quantity between 1 and 9,999. The last valid quantity is kept.';};
        field.addEventListener('input',input);field.addEventListener('blur',()=>{if(!field.checkValidity())editQty(k,current[k],field);});
        $$('[data-step-by]',el).forEach(b=>{b.setAttribute('aria-label',(Number(b.dataset.stepBy)>0?'Increase ':'Decrease ')+model.n+' quantity');b.addEventListener('click',()=>{editQty(k,current[k]+Number(b.dataset.stepBy),field);input();track('shortlist_quantity',{design_ref:model.r});});});
        const remove=$('.row-remove',el);remove.setAttribute('aria-label','Remove '+model.n);
        remove.addEventListener('click',()=>{
          const index=Object.keys(current).indexOf(k);delete current[k];track('shortlist_remove',{design_ref:model.r});remember();draw();
          fail.textContent=model.n+' removed.';const next=$$('.row-remove',rows);(next[Math.min(index,next.length-1)]||$('#empty-list a')).focus({preventScroll:true});
        });rows.append(el);
      }
    }
    function adopt(merge){
      if(merge){const merged={...saved};for(const [k,q] of Object.entries(current))merged[k]=Math.min(9999,(merged[k]||0)+q);current=merged;}
      guest=false;remember();draw();fail.textContent=merge?'Added to your list. Quantities were combined for matching items.':'This is now your shortlist.';
    }
    $('#merge-import').addEventListener('click',()=>adopt(true));$('#save-import').addEventListener('click',()=>adopt(false));
    $('#delete-list').addEventListener('click',()=>{$('#confirm-clear').hidden=false;$('#cancel-clear').focus({preventScroll:true});});
    $('#cancel-clear').addEventListener('click',()=>{$('#confirm-clear').hidden=true;$('#delete-list').focus({preventScroll:true});});
    $('#really-clear').addEventListener('click',()=>{current={};remember();draw();fail.textContent=pack(current)?'Shared copy closed. Showing your saved list.':'List cleared.';(pack(current)?$('#delete-list'):$('#empty-list a')).focus();});
    $('#list-link').addEventListener('click',()=>{copyText(viewList(current),status,'List link copied.');track('shortlist_share',{method:'copy_link'});});
    $('#get-pdf').addEventListener('click',async ev=>{
      const trigger=ev.currentTarget;trigger.disabled=true;status.textContent='Preparing your PDF…';
      try{await window.elegancPDF({...current},catalog);status.textContent='PDF prepared. Check your downloads.';track('shortlist_pdf');}
      catch{status.textContent='Use Print from your browser and choose Save as PDF.';window.print();}
      finally{trigger.disabled=false;}
    });
    updateSavedPage=()=>{if(!guest){current=saved;draw();}else $('#merge-import').hidden=!pack(saved);};draw();
  }

  // The store range, search and photo links work without a product API.
  const stockSearch=$('#shop-search');
  if(stockSearch){
    const cards=$$('.store-list [data-model]'),grid=$('.store-list .mini-grid'),sorted=$('#sort-by'),tabs=$$('[data-dept]');
    let dept=tabs.find(b=>b.dataset.dept===params.get('range'))?.dataset.dept||'all';
    const normal=t=>t.toLowerCase().replace(/[,₹]/g,'').replace(/[-.·]/g,' ').replace(/(\d)\s*mm/g,'$1 mm').replace(/\b(chair|socket|leg|bracket|frame|support|riser|cover|motor|desk|fitting|part|table)s\b/g,'$1').replace(/\bboxes\b/g,'box');
    function filterStock(){
      const words=normal(stockSearch.value).trim().split(/\s+/);const rank=sorted.value;let count=0;
      const bag=cards.slice();if(rank!=='featured')bag.sort((a,b)=>{const v=catalog[a.dataset.model],w=catalog[b.dataset.model];return rank==='name'?v.n.localeCompare(w.n,'en'):(v.p-w.p)*(rank==='low'?1:-1);});
      for(const card of bag){const k=card.dataset.model,v=catalog[k];
        const hay=normal([v.s,v.r,v.n,v.c,v.p,$('img',card).alt,card.textContent,extraSearch[k]||''].join(' '));
        card.hidden=!((dept==='all'||card.dataset.kind===dept)&&words.every(word=>hay.includes(word)));if(!card.hidden)count++;
        grid.append(card);
      }
      tabs.forEach(t=>t.setAttribute('aria-pressed',String(dept===t.dataset.dept)));
      $('.shop-total').textContent=count+(count===1?' product':' products');$('#stock-none').hidden=count!==0;
    }
    function selectDept(value){
      dept=value;try{const u=new URL(location.href);if(value!=='all')u.searchParams.set('range',value);else u.searchParams.delete('range');history.replaceState(null,'',u);}catch{}
      filterStock();track('range_filter',{item_category:dept});
    }
    tabs.forEach(t=>t.addEventListener('click',()=>selectDept(t.dataset.dept)));
    sorted.addEventListener('change',filterStock);stockSearch.addEventListener('input',filterStock);
    $('#stock-none button').addEventListener('click',()=>{stockSearch.value='';sorted.value='featured';selectDept('all');stockSearch.focus();});filterStock();
  }
  const product=$('[data-product]');
  if(product){
    const k=product.dataset.product;track('view_item',{design_ref:catalog[k].r,item_category:catalog[k].c});
    const stage=$('#picture-stage'),wall=$('#photo-wall'),thumbnails=$$('.thumb');let showing=0;
    const baseImg=$('img',stage).cloneNode();
    const showPicture=n=>{
      showing=thumbnails.length?(n+thumbnails.length)%thumbnails.length:0;
      const from=thumbnails.length?$('img',thumbnails[showing]):baseImg;
      const pic=from.cloneNode();pic.loading='eager';pic.sizes='(max-width:760px) 100vw, 54vw';
      $('img',stage).replaceWith(pic);stage.href=pic.src;
      thumbnails.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===showing)));
      const big=pic.cloneNode();big.sizes='100vw';$('.big-frame',wall).replaceChildren(big);
      $('.wall-options span',wall).textContent=catalog[k].n+(thumbnails.length?'  ·  '+(showing+1)+' / '+thumbnails.length:'');
    };
    thumbnails.forEach((a,i)=>{a.addEventListener('click',ev=>{ev.preventDefault();showPicture(i);});a.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();a.click();}});});
    stage.addEventListener('click',ev=>{if(!wall.showModal||ev.ctrlKey||ev.metaKey)return;ev.preventDefault();showPicture(showing);wall.showModal();track('product_zoom',{design_ref:catalog[k].r});});
    $('.wall-close').addEventListener('click',()=>wall.close());
    $$('[data-photo-move]').forEach(btn=>btn.addEventListener('click',()=>showPicture(showing+Number(btn.dataset.photoMove))));
    wall.addEventListener('click',ev=>{if(ev.target===wall||ev.target.matches('.big-frame'))wall.close();});
    wall.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();showPicture(showing+(ev.key==='ArrowRight'?1:-1));}});
    let touch;
    const start=ev=>{touch=ev.touches.length===1?ev.touches[0]:null;};
    const swipe=ev=>{if(touch){const x=ev.changedTouches[0].clientX-touch.clientX,y=ev.changedTouches[0].clientY-touch.clientY;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.4)showPicture(showing+(x<0?1:-1));touch=null;}};
    [wall,stage].forEach(el=>{el.addEventListener('touchstart',start,{passive:true});el.addEventListener('touchend',swipe,{passive:true});});
    $('.page-copy').addEventListener('click',()=>{copyText(publicRoot+catalog[k].s,$('.detail-media .copy-msg'),'Product link copied.');track('product_share',{method:'copy_link',design_ref:catalog[k].r});});
  }

  // The gallery changes only when requested; no timer or unexpected motion.
  const hero=$('.hero-gallery');
  if(hero){
    const slides=$$('.hero-shot',hero);let pos=0;
    const switchTo=n=>{
      pos=(n+slides.length)%slides.length;
      slides.forEach((img,i)=>{img.classList.toggle('shown',i===pos);img.setAttribute('aria-hidden',String(i!==pos));});
      const current=slides[pos];
      const link=$('.hero-caption',hero);link.firstChild.nodeValue=current.dataset.caption;link.href=current.dataset.url;
      $('.counter b',hero).textContent=String(pos+1).padStart(2,'0');$('.counter i',hero).style.setProperty('--pos',(pos*100)+'%');
    };
    $$('[data-move]',hero).forEach(button=>button.addEventListener('click',()=>switchTo(pos+Number(button.dataset.move))));
    hero.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();switchTo(pos+(event.key==='ArrowRight'?1:-1));}});
    let start;
    hero.addEventListener('touchstart',ev=>{start=ev.touches.length===1?ev.touches[0]:null;},{passive:true});
    hero.addEventListener('touchend',ev=>{if(!start)return;const dx=ev.changedTouches[0].clientX-start.clientX;const dy=ev.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.4)switchTo(pos+(dx<0?1:-1));start=null;
    },{passive:true});
  }

  // Search, group selection, incremental gallery and keyboard-accessible detail dialog.
  const detail=$('#lightbox');
  if(detail){
    const cards=$$('.design-item'),filters=$$('[data-filter]'),query=$('#query'),more=$('#more');
    let matched=[...cards], limit=12, choice='all', selected=0, shownCard=null, previousFocus=null;
    const btnQuote=$('.light-quote',detail), detailText=$('#detail-text',detail);
    const setAddress=(name,id)=>{
      try{const u=new URL(location.href);if(id)u.searchParams.set(name,id);else u.searchParams.delete(name);history.replaceState(null,'',u.href);}catch{}
    };
    const render=()=>{
      if(!query)return;
      const text=query.value.toLowerCase().trim().split(/\s+/);
      matched=cards.filter(card=>{
        const hay=[card.dataset.ref,card.dataset.cat,extraSearch[card.dataset.design]||'',catalog[card.dataset.design]?.n,catalog[card.dataset.design]?.s,card.classList.contains('imported')?'chairsindia':'',$('h3',card).textContent,$('img',card).alt].join(' ').toLowerCase();
        return (choice==='all'||card.dataset.group===choice)&&text.every(p=>hay.includes(p));
      });
      const visible=new Set(matched.slice(0,limit));cards.forEach(c=>c.hidden=!visible.has(c));
      $('.gallery-results').textContent=matched.length+(matched.length===1?' design':' designs');
      $('.no-results').hidden=!!matched.length;
      more.hidden=matched.length<=limit;
      if(!more.hidden)more.firstChild.nodeValue='Show '+Math.min(12,matched.length-limit)+' more designs ';
      filters.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===choice)));$('#gallery-chooser').value=choice;
    };
    const updateCard=idx=>{
      if(!matched.length)return;
      selected=(idx+matched.length)%matched.length;const card=matched[selected];shownCard=card;
      $('#detail-ref').textContent=card.dataset.cat+' · '+card.dataset.ref;
      $('#detail-title').textContent=$('h3',card).textContent;
      const img=$('img',card).cloneNode(false);img.loading='eager';img.sizes='(max-width:760px) 100vw, 55vw';
      detailText.textContent=img.alt.replace(/\.$/,'')+'.';$('.light-photo').replaceChildren(img);
      btnQuote.href=$('.design-enquire',card).getAttribute('href');$('.light-count').textContent=(selected+1)+' / '+matched.length;
      $('.copy-msg',detail).textContent='';$$('[data-step]',detail).forEach(b=>b.hidden=matched.length===1);
      const key=card.dataset.design;
      $('.light-page',detail).href=$('.tile-open',card).getAttribute('href');
      $('.light-wa',detail).href=waLink(unitMsg(key));
      $('[data-save]',detail).dataset.save=key;showSaved(detail);
      if(query)setAddress('design',card.dataset.design);
      detail.scrollTop=0;
    };
    const openCard=card=>{
      if(!detail.showModal||!matched.includes(card))return;
      previousFocus=document.activeElement;updateCard(matched.indexOf(card));detail.showModal();
      track('view_design',{design_ref:card.dataset.ref});
    };
    cards.forEach(card=>$('.tile-open',card).addEventListener('click',ev=>{if(!detail.showModal||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();openCard(card);}));
    const enlarge=$('.enlarge',detail);
    const expandView=flag=>{detail.classList.toggle('expanded',flag);enlarge.setAttribute('aria-pressed',String(flag));enlarge.setAttribute('aria-label',flag?'Return to details':'Full-screen photo');};
    enlarge.addEventListener('click',()=>expandView(!detail.classList.contains('expanded')));
    detail.addEventListener('close',()=>expandView(false));
    $('.close-light').addEventListener('click',()=>detail.close());
    detail.addEventListener('click',ev=>{if(ev.target===detail)detail.close();});
    detail.addEventListener('close',()=>{if(query)setAddress('design','');if(previousFocus&&previousFocus!==document.body)previousFocus.focus({preventScroll:true});});
    detail.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();updateCard(selected+(ev.key==='ArrowLeft'?-1:1));}});
    $$('[data-step]',detail).forEach(btn=>btn.addEventListener('click',()=>updateCard(selected+Number(btn.dataset.step))));
    $('.copy-link').addEventListener('click',()=>{
      if(!shownCard)return;
      const href='https://officemodularfurniture.com/portfolio?design='+encodeURIComponent(shownCard.dataset.design);
      copyText(href,$('.copy-msg',detail),'Design link copied.');
    });
    if(query){
      function filter(group){choice=group;limit=12;setAddress('category',choice==='all'?'':choice);render();}
      $('#gallery-chooser').addEventListener('change',ev=>{filter(ev.target.value);track('gallery_filter',{item_category:choice});});
      filters.forEach(btn=>btn.addEventListener('click',()=>{filter(btn.dataset.filter);track('gallery_filter',{item_category:choice});}));
      query.addEventListener('input',()=>{limit=12;render();});
      $('#clear-search').addEventListener('click',()=>{query.value='';filter('all');query.focus();});
      more.addEventListener('click',()=>{const first=matched[limit];limit+=12;render();if(first){$('.tile-open',first).focus({preventScroll:true});first.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});}});
      const cat=params.get('category');if(filters.some(b=>b.dataset.filter===cat))choice=cat;
      const target=cards.find(c=>c.dataset.design===params.get('design')||('#'+c.id)===location.hash);
      if(target){choice='all';limit=Math.ceil((cards.indexOf(target)+1)/12)*12;}
      render();
      if(target)openCard(target);
    }
  }

  // Planner: count complete modules and any remaining seats separately; never guess a quote or room capacity.
  const planner=$('#planner');
  if(planner){
    const link=$('.plan-box [data-track="quote_click"]'),list=$('#list'),copy=$('.copy-plan');let plan='';
    function refresh(){
      list.replaceChildren();$('.copy-msg').textContent='';
      const valid=planner.checkValidity();link.hidden=!valid;copy.hidden=!valid;
      if(!valid){list.textContent='Enter whole numbers: 1–10,000 desks and 0–10,000 meeting seats.';return;}
      const form=new FormData(planner);const desks=Number(form.get('desks')), seats=Number(form.get('chairs')),size=Number(form.get('layout'));
      const groups=Math.floor(desks/size),spare=desks%size;let rows=[];
      if(groups)rows.push([{1:'Single desks',2:'Two-person desk pairs',4:'Four-person pods'}[size],groups]);
      if(spare)rows.push(['Additional single desks',spare]);
      rows.push(['Task chairs',desks]);if(form.get('drawers'))rows.push(['Drawer pedestals',desks]);if(seats)rows.push(['Meeting chairs',seats]);
      rows.forEach(([name,q])=>{const row=document.createElement('div');const label=document.createElement('span'),value=document.createElement('b');label.textContent=name;value.textContent=q;row.append(label,value);list.append(row);});
      const total=desks+' desk '+(desks===1?'place':'places');
      plan='Office furniture list: '+total+'\n'+rows.map(([name,q])=>name+': '+q).join('\n')+(seats?'\nMeeting table capacity: '+seats+' seats in total.':'');
      link.href='quote.html?'+new URLSearchParams({interest:'full',qty:total,plan});
    }
    planner.addEventListener('input',refresh);planner.addEventListener('change',refresh);planner.addEventListener('reset',()=>setTimeout(refresh,0));planner.addEventListener('submit',ev=>ev.preventDefault());
    copy.addEventListener('click',()=>copyText(plan,$('.copy-msg'),'Furniture list copied.'));refresh();
  }

  // This is a real static POST form. Netlify injects form-name only when it scans the HTML.
  // The optional check looks for that server-added field. It never submits a request.
  const form=$('#quote');
  if(form){
    const refs=JSON.parse($('#design-refs').textContent);
    const get=name=>form.elements.namedItem(name);
    const name=form.getAttribute('name');
    const inserted=$('input[type="hidden"][name="form-name"]',form)?.value===name;
    const preview=$('.choice-preview'),review=$('.review'),status=$('#form-status');
    const submit=$('#submit-quote'),viaEmail=$('#write-email'),direct=$('.email-draft');
    const select=get('interest');
    const choose=key=>{const opt=Array.from(select.options).find(o=>o.dataset.key===key);if(opt)select.value=opt.value;};
    if(checkMode){
      const box=$('#form-check');
      box.hidden=false;
      box.classList.toggle('processed',inserted);
      $('p',box).textContent=inserted
        ? 'Netlify added the form-name field for office-enquiry to this deploy. Now check Forms in the Netlify project and confirm one test submission.'
        : 'No form processing detected on this page. On Netlify, enable form detection in the project serving this domain, then publish a fresh production deploy. Local previews do not process forms.';
    }
    const samples=JSON.parse($('#sample-briefs').textContent);
    const sample=params.get('example');
    if(sample && Object.prototype.hasOwnProperty.call(samples,sample)){
      const data=samples[sample];
      choose(data.interest);get('quantity').value=data.qty;get('details').value=data.details;
      if(data.city)get('city').value=data.city;
    }
    choose(params.get('interest'));
    const ref=params.get('design');
    if(ref && Object.prototype.hasOwnProperty.call(refs,ref)){
      const [title,id,key,path]=refs[ref];choose(key);
      get('design-reference').value=id+' — '+title;preview.hidden=false;
      $('small',preview).textContent=id;$('strong',preview).textContent=title;$('img',preview).src=path;$('img',preview).alt=title;
      const clearSelection=()=>{preview.hidden=true;get('design-reference').value='';};
      $('.remove-design').addEventListener('click',()=>{clearSelection();select.focus();});
      select.addEventListener('change',()=>{if(select.selectedOptions[0].dataset.key!==key)clearSelection();});
    }
    if(params.has('city'))get('city').value=clean(params.get('city')).slice(0,80);
    if(params.has('qty'))get('quantity').value=clean(params.get('qty')).slice(0,65);
    if(/^(Office furniture list|Meeting table sizing|Budget illustration|Finish choices):/.test(params.get('plan')||''))get('details').value=params.get('plan').slice(0,850);
    const web=hosted || inserted;
    const buttonText=$('span',submit);
    if(!web){
      buttonText.textContent='Prepare email enquiry';
      status.textContent='Review your request before sending it from your email app. Nothing is sent automatically.';
    } else {
      viaEmail.hidden=false;
    }
    let basket=parseLines(params.get('items')),previousInterest='',previousQuantity='',summary='';
    const include=$('#quote-basket'),offer=$('#add-saved');
    const nativeWA=$('#quote-whatsapp'),floatingWA=$('[data-dock-wa]');
    function draftLinks(){
      const target=get('selection').value?basketWa(basket):get('design-reference').value&&knows(ref)?waLink(unitMsg(ref)):waLink('Hello Eleganc, I have a furniture enquiry.');
      nativeWA.href=floatingWA.href=target;
      offer.hidden=!pack(saved)||!include.hidden||!preview.hidden||form.hidden;
      $('b',offer).textContent=Object.keys(saved).length;
    }
    function attachList(lines){
      // Make an explicit snapshot so that another tab can never silently change an enquiry in progress.
      basket={...lines};const quantities=Object.values(basket),units=quantities.reduce((a,n)=>a+n,0);
      previousQuantity=get('quantity').value;previousInterest=select.value;
      choose('mixed');preview.hidden=true;get('design-reference').value='';
      include.hidden=false;get('selection').value=note(basket);const target=$('#short-preview');target.replaceChildren();
      for(const [key,qty] of Object.entries(basket)){
        const row=make('div',null);row.append(make('span',catalog[key].r+' · '+catalog[key].n),make('strong','× '+qty));target.append(row);
      }
      summary=quantities.length+(quantities.length===1?' design / ':' designs / ')+units+(units===1?' unit':' units');
      if(!previousQuantity)get('quantity').value=summary;
      $('#edit-basket').href='shortlist.html?items='+pack(basket);
      draftLinks();
    }
    $('#omit-basket').addEventListener('click',()=>{
      include.hidden=true;get('selection').value='';if(get('quantity').value===summary)get('quantity').value=previousQuantity;
      if(select.selectedOptions[0]?.dataset.key==='mixed')select.value=previousInterest;
      draftLinks();select.focus();try{const u=new URL(location.href);u.searchParams.delete('items');history.replaceState(null,'',u);}catch{}
    });
    offer.addEventListener('click',()=>{
      if(!pack(saved))return;
      attachList(saved);$('#edit-basket').focus({preventScroll:true});track('shortlist_include');
      try{const u=new URL(location.href);u.searchParams.set('items',pack(basket));u.searchParams.delete('design');history.replaceState(null,'',u);}catch{}
    });
    if(pack(basket))attachList(basket);
    else if(params.get('items')){
      const missing=make('p','No valid product references came through. Please enter the details or return to your shortlist.','list-message');$('.quote-side').append(missing);
    }
    updateSavedPage=draftLinks;
    select.addEventListener('change',draftLinks);
    $('.remove-design').addEventListener('click',()=>{draftLinks();try{const u=new URL(location.href);u.searchParams.delete('design');history.replaceState(null,'',u);}catch{}});draftLinks();
    // Changing the language never changes the submitted field names or the visitor's input.
    const langSwitch=$('#language');
    const words={
      'Include my shortlist':'मेरी चुनी हुई सूची जोड़ें','Open email app':'ईमेल ऐप खोलें','Copy details':'विवरण कॉपी करें','Edit enquiry':'जानकारी बदलें',
      'Send to':'यहाँ भेजें:', 'or call':'या फ़ोन करें',
      'Review your enquiry':'अपनी जानकारी जाँचें','Please send by email.':'कृपया ईमेल से भेजें।',
      'This is a draft. Open your email app and press Send there, or copy the details into your own email.':'यह एक ड्राफ्ट है। अपना ईमेल ऐप खोलकर वहाँ से भेजें या जानकारी कॉपी करके अपने ईमेल में डालें।',
      'We could not confirm web delivery. Your details are here to copy or send from your email app. You can also call us.':'फ़ॉर्म मिलने की पुष्टि नहीं हो सकी। नीचे दिए गए विवरण कॉपी करें या अपने ईमेल ऐप से भेजें। आप हमें फ़ोन भी कर सकते हैं।',
      'Enquiry details copied.':'विवरण कॉपी हो गए हैं।','Enter a phone number with 8–15 digits.':'फ़ोन नंबर में 8 से 15 अंक लिखें।',

      'Get a':'कोटेशन','quote.':'माँगें','Project enquiry':'फ़र्नीचर की जानकारी',
      'Tell us what you need and where. Our Greater Noida team will contact you to discuss sizes, finishes and pricing.':'हमें सामान, संख्या और शहर बताइए। ग्रेटर नोएडा की हमारी टीम माप, रंग और कीमत पर बात करने के लिए आपसे संपर्क करेगी।',
      'Prefer to speak to us?':'फ़ोन पर बात करना चाहते हैं?', 'Have a floor plan or photos? Email them with your name and city.':'नक्शा या फोटो अपने नाम और शहर के साथ ईमेल करें।',
      'Chat on WhatsApp':'व्हाट्सऐप पर बात करें','Full name':'पूरा नाम','Phone number':'फ़ोन नंबर','Project city':'शहर','What do you need?':'आपको क्या चाहिए?','Choose an option':'विकल्प चुनें','Quantity':'संख्या','Company':'कंपनी','Email':'ईमेल','Project details':'काम का विवरण','(optional)':'(वैकल्पिक)',
      'Your name':'आपका नाम','e.g. Noida':'जैसे, नोएडा','e.g. 20 seats':'जैसे, 20 सीटें','Company name':'कंपनी का नाम','Measurements, design references or your preferred delivery date':'माप, डिज़ाइन नंबर या डिलीवरी की तारीख',
      'By sending your enquiry, you agree that Eleganc can contact you about this project.':'फ़ॉर्म भेजकर आप इस काम के बारे में Eleganc को आपसे संपर्क करने की अनुमति देते हैं।','Privacy details':'गोपनीयता की जानकारी',
      'Send enquiry':'पूछताछ भेजें','Sending…':'भेज रहे हैं…','Prepare email enquiry':'ईमेल तैयार करें','Send by email instead':'ईमेल से भेजें',
      'Thank you.':'धन्यवाद।','Your enquiry has been submitted. Our team will use the details you provided to discuss your project.':'आपकी जानकारी मिल गई है। हमारी टीम आपसे संपर्क करेगी।','Explore more designs':'अन्य डिज़ाइन देखें',
      'Complete office setup':'पूरे कार्यालय का फर्नीचर','Office workstations':'ऑफिस वर्कस्टेशन','Executive desks':'केबिन टेबल','Meeting tables':'मीटिंग टेबल','Office seating':'ऑफिस की कुर्सियाँ','Storage':'स्टोरेज','Training & classroom':'प्रशिक्षण कक्ष और क्लासरूम','Occasional tables':'सेंटर और साइड टेबल','Stools':'स्टूल','Height-adjustable desk frames':'ऊँचाई बदलने वाले फ्रेम','Desk power and cable management':'सॉकेट और केबल','Table legs and bases':'टेबल के पैर और बेस','Screen and cabinet fittings':'स्क्रीन और अलमारी की फ़िटिंग','My furniture shortlist':'मेरी चुनी हुई सूची','Bulk office furniture':'बड़ी मात्रा में फर्नीचर','Workstation partitions':'वर्कस्टेशन पार्टिशन','Furniture with installation':'फर्नीचर और इंस्टॉलेशन','Repairs or additions':'मरम्मत या अतिरिक्त सामान','Something else or not sure yet':'अन्य / अभी तय नहीं',
      'Shortlist included':'चुनी हुई सूची','Edit list':'सूची बदलें','Remove from quote':'सूची हटाएँ','Review your request before sending it from your email app. Nothing is sent automatically.':'अपने ईमेल ऐप में भेजने से पहले अनुरोध जाँचें। संदेश अपने आप नहीं भेजा जाता।'
    };
    const dict=[],original=new Map();
    for(const el of $$('.quote-side,.form-grid,.review,.sent')){
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;
      while((node=walker.nextNode()))if(Object.prototype.hasOwnProperty.call(words,node.nodeValue.trim()))dict.push([node,node.nodeValue]);
    }
    $$('input[placeholder],textarea[placeholder]',form).forEach(x=>original.set(x,x.placeholder));
    let hindi=false;
    const inLang=en=>hindi&&words[en]?words[en]:en;
    let alternateFailed=false;
    function reviewText(failed){
      alternateFailed=failed;
      $('h2',review).textContent=inLang(failed?'Please send by email.':'Review your enquiry');
      $('.review-message').textContent=inLang(failed?'We could not confirm web delivery. Your details are here to copy or send from your email app. You can also call us.':'This is a draft. Open your email app and press Send there, or copy the details into your own email.');
    }
    function language(on){
      hindi=on;const region=$('.quote-layout');region.lang=on?'hi':'en-IN';region.classList.toggle('hi-form',on);
      dict.forEach(([node,text])=>node.nodeValue=on?text.replace(text.trim(),inLang(text.trim())):text);
      for(const [el,text] of original)el.placeholder=inLang(text);
      langSwitch.lang=on?'en':'hi';langSwitch.textContent=on?'English':'हिन्दी में फ़ॉर्म भरें';
      if(web&&!submit.disabled)buttonText.textContent=inLang('Send enquiry');
      if(!review.hidden)reviewText(alternateFailed);
      if(get('phone').validity.customError)get('phone').setCustomValidity(inLang('Enter a phone number with 8–15 digits.'));
      $('.remove-design').setAttribute('aria-label',on?'चुना हुआ डिज़ाइन हटाएँ':'Remove selected design');
    }
    langSwitch.addEventListener('click',()=>{
      language(!hindi);
      try{const u=new URL(location.href);if(hindi)u.searchParams.set('lang','hi');else u.searchParams.delete('lang');history.replaceState(null,'',u);}catch{}
    });if(params.get('lang')==='hi')language(true);

    form.addEventListener('input',()=>track('enquiry_start'),{once:true});
    const checkPhone=()=>{const phone=get('phone');if(/[०-९]/.test(phone.value))phone.value=phone.value.replace(/[०-९]/g,v=>'०१२३४५६७८९'.indexOf(v));const digits=get('phone').value.replace(/\D/g,'');get('phone').setCustomValidity(digits.length>=8&&digits.length<=15?'':inLang('Enter a phone number with 8–15 digits.'));};
    get('phone').addEventListener('input',checkPhone);
    get('phone').addEventListener('change',checkPhone);
    function draft(failed){
      const entries=[['Name','name'],['Phone','phone'],['City','city'],['Company','company'],['Email','email'],['Product','interest'],['Design','design-reference'],['Selection','selection'],['Quantity','quantity'],['Details','details']];
      const value='Hello Eleganc,\n\nPlease send me a quote for the following:\n\n'+entries.filter(([,field])=>get(field).value.trim()).map(([k,field])=>k+': '+get(field).value.trim()).join('\n');
      $('pre',review).textContent=value;
      reviewText(failed);
      direct.href='mailto:'+email+'?subject='+encodeURIComponent('Quote request — '+get('interest').value)+'&body='+encodeURIComponent(value);
      $('.copy-msg',review).textContent='';form.hidden=true;review.hidden=false;draftLinks();review.focus({preventScroll:true});review.scrollIntoView({block:'start'});
      if(failed) track('enquiry_fallback');
    }
    viaEmail.addEventListener('click',()=>{if(!submit.disabled)draft(false);});
    $('.copy-brief').addEventListener('click',()=>copyText($('pre',review).textContent,$('.copy-msg',review),inLang('Enquiry details copied.')));
    $('.edit-draft').addEventListener('click',()=>{review.hidden=true;form.hidden=false;draftLinks();form.scrollIntoView({block:'start'});get('name').focus({preventScroll:true});});
    // Without this enhancement, the native POST uses /thank-you. With JS, use the Netlify
    // documented root POST so an ordinary static thank-you page cannot fake a receipt.
    form.addEventListener('submit',async event=>{
      event.preventDefault();checkPhone();
      if(!form.reportValidity()||submit.disabled)return;
      if(!web){draft(false);return;}
      if(get('bot-field').value){draft(true);return;}
      submit.disabled=viaEmail.disabled=true;buttonText.textContent=inLang('Sending…');status.textContent='';langSwitch.disabled=true;
      let timer;
      try {
        const abort=new AbortController();timer=setTimeout(()=>abort.abort(),18000);
        const body=new URLSearchParams(new FormData(form));
        body.set('form-name',name); // only one value, even in the processed version
        const response=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString(),signal:abort.signal});
        if(!response.ok)throw new Error('Enquiry not accepted');
        const result=await response.text();
        const pageMatch=result.match(/<body\b[^>]*\bdata-page=["']?([^"'\s>]+)/i);
        if(pageMatch&&pageMatch[1]!=='thank-you')throw new Error('Unexpected static page');
        // In an unconfirmed deploy, never treat the static site's HTTP 200 as delivery.
        if(!inserted&&!/<(?:title|h1)[^>]*>\s*(?:thank you|thanks|form submitted)\b/i.test(result))throw new Error('No receipt');
        form.hidden=true;const done=$('.sent');done.hidden=false;done.focus({preventScroll:true});done.scrollIntoView({block:'start'});
        track('generate_lead',{method:'netlify_form',request_type:get('selection').value?'shortlist':get('design-reference').value?'single_design':'general'});form.reset();preview.hidden=true;include.hidden=true;get('selection').value='';get('design-reference').value='';draftLinks();
      } catch {draft(true);} finally {clearTimeout(timer);submit.disabled=viaEmail.disabled=false;buttonText.textContent=inLang('Send enquiry');langSwitch.disabled=false;}
    });
  }

  // Buyer guides: jump links, print, and in-page checklists. Nothing is stored or sent.
  const readTools=$('.read-actions');
  if(readTools){
    readTools.hidden=false;
    $('.copy-guide',readTools).addEventListener('click',()=>copyText($('link[rel="canonical"]').href,$('.copy-msg',readTools),'Article link copied.'));
    const chapters=$$('.chapter'), anchors=$$('.read-rail nav a');
    let queued=false,current=-1;
    function locate(){
      queued=false;
      const mark=$('.mast').offsetHeight+Math.min(105,innerHeight*.17);
      let idx=0;
      chapters.forEach((section,i)=>{if(section.getBoundingClientRect().top<mark)idx=i;});
      if(idx===current)return;
      current=idx;
      anchors.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    }
    function frame(){if(!queued){queued=true;requestAnimationFrame(locate);}}
    window.addEventListener('scroll',frame,{passive:true});window.addEventListener('resize',frame);locate();
  }
  $$('.task-list').forEach(list=>{
    $('.list-actions',list).hidden=false;
    const boxes=$$('input[type="checkbox"]',list);
    const status=()=>{$('.check-count',list).textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' checked';};
    list.addEventListener('change',status);
    $('.reset-list',list).addEventListener('click',()=>{boxes.forEach(b=>{b.checked=false;});status();});status();
  });
  $$('.print-page').forEach(btn=>btn.addEventListener('click',()=>{
    const list=btn.closest('.task-list');
    if(list)document.body.classList.add('print-list-only');
    window.print();
    document.body.classList.remove('print-list-only');
  }));

  // Centred rectangular top, two equally occupied long edges and no end chairs.
  const tool=$('#table-fit');
  if(tool){
    tool.hidden=false;
    const fields=$$('select,input',tool),result=$('#table-result'),jump=$('a[data-track="quote_click"]',tool);
    const mm=value=>value.toLocaleString('en-IN')+' mm';
    function calculate(){
      jump.hidden=true;result.replaceChildren();
      if(fields.some(f=>!f.checkValidity())){
        result.textContent='Check the highlighted measurements. Use whole millimetres in every field.';return;
      }
      const [seats,chair,extra,top,roomLength,roomWidth]=fields.map(f=>Number(f.value));
      const length=(seats/2)*(chair+extra),end=(roomLength-length)/2,side=(roomWidth-top)/2;
      if(end<=0||side<=0){
        result.textContent='A top of '+mm(length)+' × '+mm(top)+' leaves no space on at least one edge. Try fewer places, a different arrangement or a larger room.';return;
      }
      const dimensions=length+' × '+top+' mm';
      const rows=[['Estimated seating span',length],['Margin at each end',end],['Margin on each long side',side]];
      for(const [label,value] of rows){
        const row=document.createElement('div'),key=document.createElement('span'),output=document.createElement('strong');
        key.textContent=label;output.textContent=mm(value);row.append(key,output);result.append(row);
      }
      const plan='Meeting table sizing: '+seats+' people, '+(seats/2)+' on each long side, no end chairs.\nRoom: '+roomLength+' × '+roomWidth+' mm.\nChair width: '+chair+' mm. Extra per place: '+extra+' mm.\nInitial top estimate: '+dimensions+'. Please confirm leg positions and clearances.';
      jump.href='quote.html?'+new URLSearchParams({interest:'meeting',qty:'1 table for '+seats+' people',plan});jump.hidden=false;
    }
    tool.addEventListener('input',calculate);tool.addEventListener('change',calculate);
    $('#size-reset',tool).addEventListener('click',()=>{fields.forEach(f=>{if(f.tagName==='SELECT')f.value='8';else f.value=f.defaultValue;});calculate();});
    calculate();
  }
  // Estimates use only catalogue prices and explicit, optional buyer allowances.
  const costForm=$('#estimate');
  if(costForm){
    const summary=$('#cost-summary'),warn=$('#cost-warning'),acts=$('#cost-buttons');let currentEstimate='';const quickWa=$('[data-dock-wa]'),baseWa=quickWa.href;
    const rupees=id=>Math.round(100*(Number($('#cost-'+id).value)||0));
    function calculateBudget(){
      summary.replaceChildren();$('.cost-out .copy-msg').textContent='';acts.hidden=true;quickWa.href=baseWa;
      if(!costForm.checkValidity()){
        warn.textContent='Use 1–10,000 people and non-negative amounts with up to two decimal places.';return;
      }
      const n=Number($('#count-seats').value),a=$('#cost-chair').value,b=$('#cost-frame').value,top=rupees('top'),extra=rupees('extra'),once=rupees('once');
      let total=0,breakdown=[],lines={};
      const row=(s,c,important=false)=>{const el=make('div',null,important?'sum-total':'');el.append(make('span',s),make('b',money(c/100)));summary.append(el);};
      const add=(label,cents,mult=n)=>{if(!cents)return;const part=cents*mult;total+=part;row(label+(mult>1?' × '+mult:''),part);breakdown.push(label+': '+mult+' × '+money(cents/100)+' = '+money(part/100));};
      for(const k of [a,b])if(knows(k)){add(catalog[k].n,catalog[k].p*100);lines[k]=n;}
      add('Top or desk allowance',top);add('Other items',extra);add('One-off costs',once,1);
      if(!total){warn.textContent='Choose a product or enter at least one allowance to see an estimate.';return;}
      row('Estimated total',total,true);row('Per person',Math.round(total/n));
      const scope=[!top?(b?'No worktop':'No worktop or complete desk'):'',!a?'No chair':''].filter(Boolean).join(' · ');
      warn.textContent=(scope?scope+' included. ':'')+'Only these lines are counted. No separate GST or delivery charge is automatically applied.';
      currentEstimate='Budget illustration: '+n+' desk places.\n'+breakdown.join('\n')+'\nEstimated: '+money(total/100)+'. Please verify rates, included items, tax, delivery and fitting.';
      $('#price-quote').href='quote.html?'+new URLSearchParams({interest:'full',qty:n+' places',plan:currentEstimate});
      quickWa.href=$('#price-wa').href=waLink('Hello Eleganc, please check this estimate.\n'+currentEstimate);
      const list=$('#price-list');list.hidden=!pack(lines)||n>9999;list.href='shortlist.html?items='+pack(lines);acts.hidden=false;
    }
    costForm.addEventListener('submit',ev=>ev.preventDefault());costForm.addEventListener('input',calculateBudget);costForm.addEventListener('change',calculateBudget);
    costForm.addEventListener('reset',()=>setTimeout(calculateBudget,0));costForm.addEventListener('change',()=>track('budget_adjusted'),{once:true});
    $('#copy-cost').addEventListener('click',()=>{copyText(currentEstimate,$('.cost-out .copy-msg'),'Estimate copied.');track('estimate_copy');});calculateBudget();
  }
  // Gallery-backed material samples. Only the three enumerated selections travel in a palette link.
  const finishes=$('#finish-kit');
  if(finishes){
    const preset=params.get('palette'),model=params.get('design'),useDesign=knows(model)&&!catalog[model].p;
    if(useDesign){const el=$('#finish-design');el.hidden=false;el.textContent='For '+catalog[model].r+' · '+catalog[model].n;}
    if(/^[0-2][0-2][0-3]$/.test(preset||''))$$('fieldset',finishes).forEach((box,i)=>{$$('input',box)[Number(preset[i])].checked=true;});
    let copyURL;
    const paint=()=>{
      const opts=$$('input:checked',finishes);const [tone,frame,screen]=opts.map(x=>x.dataset.caption);
      const palette=opts.map(x=>x.value).join('');
      $$('[data-tone]').forEach(p=>p.hidden=p.dataset.tone!==palette[0]);
      $$('.swatch-strip i').forEach((el,i)=>{el.style.backgroundColor=opts[i].dataset.shade;el.classList.toggle('without',opts[i].dataset.shade==='transparent');});
      $('#palette').textContent=[tone,frame,screen].join('  /  ');$('.copy-msg',finishes).textContent='';
      const plan='Finish choices: '+tone+' worktop, '+frame+' frame. Divider: '+screen+'. Please confirm availability and show matching physical samples.';
      const pref=new URLSearchParams(useDesign?{design:model,plan}:{interest:'workstations',plan});$('#finish-quote').href='quote.html?'+pref;
      $("[data-dock-wa]").href=$('#finish-wa').href=waLink((useDesign?unitMsg(model):'Hello Eleganc, I am planning a desk.')+'\n'+plan);
      copyURL=publicRoot+'materials-and-finishes?palette='+palette+(useDesign?'&design='+model:'');
    };
    finishes.addEventListener('change',()=>{paint();track('finish_selected');});$('#copy-finish').addEventListener('click',()=>copyText(copyURL,$('.copy-msg',finishes),'Palette link copied.'));paint();
  }
  const dock=$('.dock');if(dock&&page==='index'){const adjustDock=()=>dock.classList.toggle('slim',window.scrollY>140);addEventListener('scroll',adjustDock,{passive:true});adjustDock();}
  // Motion is modest, non-blocking and entirely optional. Off-screen elements are never hidden.
  if(!reduced&&'IntersectionObserver' in window){
    const seen=new IntersectionObserver(entries=>entries.forEach(ent=>{if(ent.isIntersecting){ent.target.classList.add('entered');seen.unobserve(ent.target);}}),{rootMargin:'0px 0px 6% 0px',threshold:.04});
    $$('.row-intro,.story-text,.case-pair,.map-content,.chronology h2,.testimonial-grid,.making-grid,.toolhub .wrap').forEach(el=>seen.observe(el));
  }
  window.elegancTools=Object.freeze({showSaved,track,money,make});
})();

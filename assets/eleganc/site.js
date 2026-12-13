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
    gtag('config', analyticsId, {page_location: identifyPage(), allow_google_signals:false, allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    script.async = true;
    document.head.append(script);
  }
  function track(action, details={}){
    if (active && preference() && !limited) gtag('event',action,{site_section:page, page_location:identifyPage(),...details});
  }
  startAnalytics();
  document.addEventListener('click',ev=>{const el=ev.target.closest('[data-track]'); if(el)track(el.dataset.track);});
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
  matchMedia('(max-width:760px)').addEventListener('change',()=>showMenu(false));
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
        const hay=[card.dataset.ref,card.dataset.cat,$('h3',card).textContent,$('img',card).alt].join(' ').toLowerCase();
        return (choice==='all'||card.dataset.group===choice)&&text.every(p=>hay.includes(p));
      });
      const visible=new Set(matched.slice(0,limit));cards.forEach(c=>c.hidden=!visible.has(c));
      $('.gallery-results').textContent=matched.length+(matched.length===1?' design':' designs');
      $('.no-results').hidden=!!matched.length;
      more.hidden=matched.length<=limit;
      if(!more.hidden)more.firstChild.nodeValue='Show '+Math.min(12,matched.length-limit)+' more designs ';
      filters.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===choice)));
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
      if(query)setAddress('design',card.dataset.design);
      detail.scrollTop=0;
    };
    const openCard=card=>{
      if(!detail.showModal||!matched.includes(card))return;
      previousFocus=document.activeElement;updateCard(matched.indexOf(card));detail.showModal();
      track('view_design',{design_ref:card.dataset.ref});
    };
    cards.forEach(card=>$('.tile-open',card).addEventListener('click',ev=>{if(!detail.showModal||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();openCard(card);}));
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
      filters.forEach(btn=>btn.addEventListener('click',()=>filter(btn.dataset.filter)));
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
    if(/^(Office furniture list|Meeting table sizing):/.test(params.get('plan')||''))get('details').value=params.get('plan').slice(0,480);
    const web=hosted || inserted;
    const buttonText=$('span',submit);
    if(!web){
      buttonText.textContent='Prepare email enquiry';
      status.textContent='Review your request before sending it from your email app. Nothing is sent automatically.';
    } else {
      viaEmail.hidden=false;
    }
    form.addEventListener('input',()=>track('enquiry_start'),{once:true});
    const checkPhone=()=>{const digits=get('phone').value.replace(/\D/g,'');get('phone').setCustomValidity(digits.length>=8&&digits.length<=15?'':'Enter a phone number with 8–15 digits.');};
    get('phone').addEventListener('input',checkPhone);
    get('phone').addEventListener('change',checkPhone);
    function draft(failed){
      const entries=[['Name','name'],['Phone','phone'],['City','city'],['Company','company'],['Email','email'],['Product','interest'],['Design','design-reference'],['Quantity','quantity'],['Details','details']];
      const value='Hello Eleganc,\n\nPlease send me a quote for the following:\n\n'+entries.filter(([,field])=>get(field).value.trim()).map(([k,field])=>k+': '+get(field).value.trim()).join('\n');
      $('pre',review).textContent=value;
      $('h2',review).textContent=failed?'Please send by email.':'Review your enquiry';
      $('.review-message').textContent=failed?'We could not confirm web delivery. Your details are here to copy or send from your email app. You can also call us.':'This is a draft. Open your email app and press Send there, or copy the details into your own email.';
      direct.href='mailto:'+email+'?subject='+encodeURIComponent('Quote request — '+get('interest').value)+'&body='+encodeURIComponent(value);
      $('.copy-msg',review).textContent='';form.hidden=true;review.hidden=false;review.focus({preventScroll:true});review.scrollIntoView({block:'start'});
      if(failed) track('enquiry_fallback');
    }
    viaEmail.addEventListener('click',()=>{if(!submit.disabled)draft(false);});
    $('.copy-brief').addEventListener('click',()=>copyText($('pre',review).textContent,$('.copy-msg',review),'Enquiry details copied.'));
    $('.edit-draft').addEventListener('click',()=>{review.hidden=true;form.hidden=false;form.scrollIntoView({block:'start'});get('name').focus({preventScroll:true});});
    // Without this enhancement, the native POST uses /thank-you. With JS, use the Netlify
    // documented root POST so an ordinary static thank-you page cannot fake a receipt.
    form.addEventListener('submit',async event=>{
      event.preventDefault();checkPhone();
      if(!form.reportValidity()||submit.disabled)return;
      if(!web){draft(false);return;}
      if(get('bot-field').value){draft(true);return;}
      submit.disabled=viaEmail.disabled=true;buttonText.textContent='Sending…';status.textContent='';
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
        track('generate_lead',{method:'netlify_form'});form.reset();preview.hidden=true;
      } catch {draft(true);} finally {clearTimeout(timer);submit.disabled=viaEmail.disabled=false;buttonText.textContent='Send enquiry';}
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
})();

/* On-device A4 shortlist with searchable text and linked, local image thumbnails.
   The only input is an enumerated product reference and its quantity. */
(()=>{
  'use strict';
  const ascii=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[·–—]/g,'-').replace(/[^\x20-\x7e]/g,'').replace(/[()\\]/g,'\\$&');
  const root='https://officemodularfurniture.com/';
  const inr=x=>'INR '+x.toLocaleString('en-IN');
  async function thumb(url){
    try{
      const image=new Image();image.src=url;await image.decode();
      const canvas=document.createElement('canvas');canvas.width=246;canvas.height=162;
      const ctx=canvas.getContext('2d');ctx.fillStyle='#faf9f6';ctx.fillRect(0,0,246,162);
      const s=Math.min(246/image.naturalWidth,162/image.naturalHeight),w=image.naturalWidth*s,h=image.naturalHeight*s;
      ctx.imageSmoothingQuality='high';ctx.drawImage(image,(246-w)/2,(162-h)/2,w,h);
      return atob(canvas.toDataURL('image/jpeg',.84).split(',')[1]);
    }catch{return null;}
  }
  window.elegancPDF=async (quantities,products)=>{
    const keys=Object.keys(quantities),count=keys.length,perPage=8,pageCount=Math.ceil(count/perPage);
    const store=keys.filter(k=>products[k].p);const sum=store.reduce((n,k)=>n+quantities[k]*products[k].p,0);
    const parts=['', '<< /Type /Catalog /Pages 2 0 R >>', '', ...['Helvetica','Helvetica-Bold','Times-Roman','Times-Italic'].map(name=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+name+' /Encoding /WinAnsiEncoding >>')];
    const obj=data=>{parts.push(data);return parts.length-1;};
    const pages=[],green='.085 .21 .175',rust='.62 .295 .14',grey='.298 .345 .315',rule='.83 .85 .81';
    const stream=(data,options='')=>'<< '+options+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream';
    const stamp=new Date().toLocaleDateString('en-GB',{day:'numeric',year:'numeric',month:'short',timeZone:'Asia/Kolkata'});
    for(let pn=0;pn<pageCount;pn++){
      const here=keys.slice(pn*perPage,(pn+1)*perPage);const pics=await Promise.all(here.map(k=>thumb(products[k].im)));
      let raw='',xobjects='',links=[];
      const font=(s,x,y,size=11,face=1,color=green)=>{raw+=`BT /F${face} ${size} Tf ${color} rg 1 0 0 1 ${x} ${842-y} Tm (${ascii(s)}) Tj ET\n`;};
      const line=(top,col=rule)=>{raw+=`${col} RG 0.6 w 36 ${842-top} m 559 ${842-top} l S\n`;};
      const link=(url,x,y,x2,y2)=>links.push(obj('<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect ['+x+' '+(842-y2)+' '+x2+' '+(842-y)+'] /A << /S /URI /URI ('+ascii(url)+') >> >>')+' 0 R');
      raw+=`${green} rg 0 829 595 13 re f\n`;
      font('Eleganc',36,55,27,3);font('MODULAR SYSTEM',38,68,7,2,grey);font('FURNITURE SHORTLIST',384,46,10,2,rust);font(stamp+'    /    Page '+(pn+1)+' of '+pageCount,384,63,10,1,grey);
      font('Project selection',36,106,26,4);font(count+' design'+(count===1?'':'s')+'   /   '+Object.values(quantities).reduce((a,b)=>a+b,0)+' units',383,104,11,2);
      font('Select a photograph or name to open its product page.',36,123,9,1,grey);
      line(138,green);font('PRODUCT REFERENCE',38,155,8,2,grey);font('QTY',324,155,8,2,grey);font('UNIT PRICE',377,155,8,2,grey);font('LINE TOTAL',478,155,8,2,grey);line(164);
      here.forEach((k,i)=>{
        const d=products[k],q=quantities[k],y=164+i*61;
        if(pics[i]){
          const no=obj(stream(pics[i],'/Type /XObject /Subtype /Image /Width 246 /Height 162 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode'));
          xobjects+='/I'+i+' '+no+' 0 R ';raw+=`q 65 0 0 43 36 ${842-y-52} cm /I${i} Do Q\n`;
        }
        font(d.r,113,y+24,9,2,rust);font(d.n,113,y+40,10,2);font(q,324,y+33,10,2);
        font(d.p?inr(d.p):'On request',377,y+33,9.5,1,grey);font(d.p?inr(d.p*q):'-',478,y+33,9.5,2);
        line(y+61);link(root+d.s,36,y,314,y+60);
      });
      const floor=Math.min(654,164+here.length*61+6);
      if(pn===pageCount-1){
        const caption=store.length?(store.length<count?'ChairsIndia subtotal only':'Retail reference subtotal'):'Made-to-order designs';
        raw+=`.932 .944 .91 rg 36 ${842-floor-46} 523 40 re f\n`;
        font(caption,48,floor+31,13,2);font(sum?inr(sum):'Price on request',383,floor+31,13,2);
        font('A request for pricing, not an order. Retail references: ChairsIndia.in, checked 14 Dec 2026.',36,floor+65,9.5,1,grey);
        font('Unpriced items are excluded. Confirm specifications, tax, delivery and fitting in a written quote.',36,floor+80,9.5,1,grey);
        font('Request a combined quote at officemodularfurniture.com/quote',36,floor+99,10,2,rust);
        link(root+'quote?items='+keys.map(k=>k+'.'+quantities[k]).join(','),35,floor+85,450,floor+107);
      }else font('Continued on the next page. The final page includes a summary for the whole selection.',36,floor+32,10,4,grey);
      line(773,green);font('Eleganc Modular System Pvt Ltd',36,793,10,2);font('+91 72900 58355    /    emsplnoida@gmail.com',317,793,10,1);
      font('First Floor, G-25, Block G, Industrial Area, Surajpur Site 4, Greater Noida, Uttar Pradesh 201308',36,812,9,1,grey);
      const feed=obj(stream(raw));pages.push(obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> /XObject << '+xobjects+'>> >> /Contents '+feed+' 0 R /Annots ['+links.join(' ')+'] >>')+' 0 R');
    }
    parts[2]='<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.join(' ')+'] >>';
    let pdf='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n',xref='xref\n0 '+parts.length+'\n0000000000 65535 f \n';
    for(let i=1;i<parts.length;i++){xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=i+' 0 obj\n'+parts[i]+'\nendobj\n';}
    pdf+=xref+'trailer\n<< /Size '+parts.length+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n';
    const bytes=new Uint8Array(pdf.length);for(let i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i);
    const link=document.createElement('a'),file=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
    link.href=file;link.download='Eleganc-Shortlist.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(file),60000);
  };
})();

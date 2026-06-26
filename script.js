const features=[
 {title:"Intelligent Automation",desc:"AI agents learn and adapt to your workflows, reducing manual effort by 90%.",icon:"cog-8-tooth.svg"},
 {title:"Real-Time Sync",desc:"Process and synchronize data across systems in milliseconds with zero lag.",icon:"link-solid.svg"},
 {title:"Advanced Scheduling",desc:"Complex workflow orchestration with conditional logic and error handling.",icon:"arrow-path.svg"},
 {title:"API-First Architecture",desc:"RESTful and webhook API for seamless integration with your tech stack.",icon:"link.svg"},
 {title:"Security & Compliance",desc:"SOC 2 Type II certified with encryption, audit logs, and role-based access.",icon:"cube-16-solid.svg"},
 {title:"Analytics Dashboard",desc:"Real-time insights into automation metrics, performance, and cost savings.",icon:"chart-pie.svg"}
];
const plans=[
 {k:"starter",t:"Starter",s:"For teams",f:"Up to 5 automations • 10K records/month",p:1500},
 {k:"pro",t:"Professional",s:"For growth",f:"Up to 50 automations • 500K records/month",p:5000},
 {k:"enterprise",t:"Enterprise",s:"For scale",f:"Unlimited automations • Custom quotas",p:15000}
];
const currencies={USD:{r:1,s:"$",d:2},EUR:{r:.92,s:"€",d:2},INR:{r:82.5,s:"₹",d:0}};
const periodRates={monthly:1,yearly:9.6};
const root=document.getElementById('plans');
const ftGrid=document.getElementById('feature-grid');
const currency=document.getElementById('currency');
const toggle=document.getElementById('billing-toggle');
const loader=document.getElementById('site-loader');
const knob=document.querySelector('.toggle-knob');
let state={currency:"USD",billing:"monthly",accordion:false,activeFtIdx:0};
const formatPrice=(c,cur)=>cur.d?`${cur.s}${(c/100).toFixed(cur.d)}`:`${cur.s}${Math.round(c/100)}`;
const periodSuffix=()=>state.billing==="monthly"?"mo":"yr";
const iconImg=(name,cls)=>`<img src="SVGs/${name}" alt="" class="${cls}"/>`;
const planMarkup=p=>{
 const cur=currencies[state.currency];
 const price=Math.round(p.p*periodRates[state.billing]*cur.r);
 return `<article class="price-card bg-[#071723] rounded-lg p-6 border border-slate-700${p.k==='pro'?' ring-2 ring-accent':''}" data-plan="${p.k}" tabindex="0">
   <h3 class="text-xl font-bold mb-2">${p.t}</h3>
   <p class="text-slate-400 text-sm mb-4">${p.s}</p>
   <div class="text-4xl font-bold mb-1"><span class="price-value">${formatPrice(price,cur)}</span><span class="text-base text-slate-400">/${periodSuffix()}</span></div>
   <p class="text-slate-500 text-xs mb-4">${p.f}</p>
   <a href="#" class="w-full py-2 px-4 bg-accent text-[#041b2b] font-bold rounded transition-all duration-150 hover:scale-105 inline-block text-center">Choose Plan</a>
  </article>`;
};
const featureMarkup=(f,i,mobile)=>mobile?`<div class="feature-accordion border border-slate-700 rounded-lg overflow-hidden">
    <button class="w-full px-4 py-3 bg-[#0a2e3e] flex items-center justify-between font-bold text-left transition-all duration-150 hover:bg-[#0f4c75]" data-idx="${i}"><span class="inline-flex items-center gap-3">${iconImg(f.icon,'feature-icon')}${f.title}</span>${iconImg('chevron-down.svg','accordion-icon transition-transform duration-150')}</button>
    <div class="content max-h-0 overflow-hidden transition-all duration-300"><p class="px-4 py-3 text-slate-400 text-sm">${f.desc}</p></div>
   </div>`:`<div class="feature-bento bg-[#0a2e3e] border border-slate-700 rounded-lg p-6 hover:border-accent transition-all duration-150 group cursor-default" data-idx="${i}">
    <div class="flex items-center gap-3 mb-4">${iconImg(f.icon,'feature-icon')}<h3 class="font-bold group-hover:text-accent transition-colors duration-150">${f.title}</h3></div>
    <p class="text-slate-400 text-sm">${f.desc}</p>
   </div>`;
const renderPrices=()=>{root.innerHTML=plans.map(planMarkup).join('');};
const attachFeatureEvents=()=>{
 ftGrid.querySelectorAll('.feature-accordion').forEach((el,i)=>{
  const btn=el.querySelector('button');
  const cnt=el.querySelector('.content');
  btn.addEventListener('click',()=>{
   const open=cnt.classList.contains('open');
   ftGrid.querySelectorAll('.content').forEach(c=>{c.classList.remove('open');c.style.maxHeight='0'});
   if(!open){cnt.classList.add('open');cnt.style.maxHeight=cnt.scrollHeight+'px';state.activeFtIdx=i;}
  });
 });
};
const renderFeatures=()=>{
 const mobile=window.matchMedia('(max-width:768px)').matches;
 state.accordion=mobile;
 ftGrid.innerHTML=features.map((f,i)=>featureMarkup(f,i,mobile)).join('');
 if(mobile)attachFeatureEvents();
};
const setBillingStyle=b=>{
 toggle.classList.toggle('bg-accent',b==='yearly');
 toggle.classList.toggle('bg-slate-600',b==='monthly');
};
const toggleBilling=()=>{
 const next=state.billing==='monthly'?'yearly':'monthly';
 state.billing=next;
 toggle.setAttribute('aria-checked',String(next==='yearly'));
 knob.style.transform=next==='yearly'?'translateX(32px)':'translateX(0)';
 setBillingStyle(next);
 renderPrices();
};
currency.addEventListener('change',e=>{state.currency=e.target.value;renderPrices();});
toggle.addEventListener('click',toggleBilling);
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
 const was=state.accordion;
 renderFeatures();
 if(!was&&state.accordion){const items=ftGrid.querySelectorAll('.feature-accordion');if(items[state.activeFtIdx]){const cnt=items[state.activeFtIdx].querySelector('.content');cnt.classList.add('open');cnt.style.maxHeight=cnt.scrollHeight+'px';}}
},120);});
const init=()=>{loader?.classList.add('hidden');currency.value=state.currency;renderFeatures();renderPrices();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

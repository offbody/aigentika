import React, {useEffect, useRef} from 'react';

const icons = ['secure','agent','cloud','data'];
const still = {
  secure:'DMG5FMBLt', agent:'j161p0r8t', cloud:'iUODQDFjj', data:'GRtefLlaU',
  system:'xf1RX_4Nx', sla:'sNVcdyQZQ', token:'dXCK7gIwo'
};
const motionUrl = '/assets/home-motion.mjs';
// Compact Russian copy for the fixed-width teasers on the home page.
const previews={
  'cigna-smart-health-systems':['Cigna: умная медицина'],
  'aetna-health-data-ecosystem':['Aetna: медицинские данные','Защищённый ИИ автоматизировал обработку данных Aetna для персонального ухода и клинической аналитики.'],
  'anthem-neural-care-network':['Anthem: нейросеть для клиник'],
  'what-it-takes-to-turn-ai-into-a-business-asset':[null,'Пользоваться ИИ легко. Чтобы он приносил пользу всему бизнесу, нужен системный подход.'],
  'why-your-ai-outputs-feel-inconsistent':['Почему ответы ИИ нестабильны','Если ИИ то блестяще справляется, то даёт бесполезный ответ, причину стоит искать в устройстве системы.'],
  'from-prompting-to-systems-the-real-shift-in-ai':[null,'Преимущество дают системы, которые стабильно выдают верный результат, даже без идеальных промптов.']
};
const tabs = {
  board:['LbCvx9jMZ','XRGLpj3KC'],
  features:['TMLErFAXs','og8aqDC5Q','X6wc81ASb','qF_acR_Xc']
};

// Keep the published tap handlers. Expose their live selection to keyboards
// and assistive technology even during the automatic demo.
function bindTabs(el, name, select) {
  const buttons = () => [...el.querySelectorAll('[data-highlight][tabindex]')].slice(0,tabs[name].length);
  const sync = () => {
    const list=buttons();
    if(!list.length) return;
    const group=name==='board' ? list[0].parentElement.parentElement : list[0].parentElement;
    group.setAttribute('role','tablist');
    group.setAttribute('aria-orientation',name==='board'?'vertical':'horizontal');
    group.setAttribute('aria-label',name==='board'?'Режим работы':'Возможности продукта');
    for(const button of list){
      button.setAttribute('role','tab');
      const state=name==='board'?button:button.querySelector('.framer-edNdp');
      button.setAttribute('aria-selected',String(state?.dataset.framerName==='Active'));
    }
  };
  const keys = event => {
    const list=buttons(), index=list.indexOf(event.target);
    if(index<0) return;
    const vertical=name==='board'?{ArrowUp:-1,ArrowDown:1}:{};
    const step={...vertical,ArrowLeft:-1,ArrowRight:1,Home:-index,End:list.length-1-index,Enter:0,' ':0}[event.key];
    if(step===undefined) return;
    event.preventDefault();
    event.stopPropagation();
    const next=(index+step+list.length)%list.length;
    list[next].focus({preventScroll:true});
    select(tabs[name][next]);
  };
  const observer=new MutationObserver(sync);
  observer.observe(el,{subtree:true,childList:true,attributeFilter:['data-framer-name']});
  el.addEventListener('keydown',keys,true);
  return ()=>{observer.disconnect();el.removeEventListener('keydown',keys,true)};
}

function bindQuestions(el){
  const sync=()=>{
    for(const item of el.querySelectorAll('.framer-OZjHk')){
      item.setAttribute('role','button');
      item.setAttribute('aria-pressed',String(item.dataset.framerName==='Active'));
    }
    for(const row of el.querySelectorAll('.framer-bSQwe')){
      const question=row.querySelector('.framer-fwn1ww');
      row.tabIndex=-1;
      question?.setAttribute('role','button');
      question?.setAttribute('aria-expanded',String(row.dataset.framerName==='Open'));
    }
  };
  const observer=new MutationObserver(sync);
  observer.observe(el,{subtree:true,childList:true,attributeFilter:['data-framer-name']});
  return ()=>observer.disconnect();
}

export function Scene({name,src,value,suffix,description,item,index}) {
  const host=useRef(null);
  useEffect(()=>{
    const el=host.current, icon=icons.includes(name);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const phone=matchMedia('(max-width:809px)');
    const narrow=matchMedia('(max-width:1199px)');
    const card=name==='project'||name==='article'||name==='reviews';
    const keep=card||name==='number'||name==='faq'||name==='subscribe';
    const [title,summary]=previews[item?.slug]||[];
    let active=false, instance, frame, dispose, generation=0, shown=false;
    const draw=variant=>instance.render({
      variant,
      ...(name==='subscribe' && {variant:value?'L6CzQwmYC':'iQrv24tPK',ndIts7wx1:phone.matches?'Получать':'Подписаться'}),
      ...(name==='reviews' && {variant:phone.matches?'T5tw37N99':narrow.matches?'Tx6BkVCKF':'LNZFVI9xT'}),
      ...(name==='project' && {
        variant:phone.matches?'pG3smCuuc':narrow.matches?'ysfroVNZm':'ky_SUP0ij',
        BijNlsIQn:'//2026',CngPDJ3wz:true,JVCQw4dp3:{src:item.logo,alt:''},
        k3c8LBswF:summary||item.text,M2fZSWgne:(narrow.matches&&title)||item.name,SD3yz9N4N:{src:item.image,alt:''}
      }),
      ...(name==='article' && {
        variant:phone.matches||(!index&&narrow.matches)?'Oq3Zm6F3q':index?'HZZvAixqY':'GIyOsyjei',
        Ax31eqAyo:summary||item.text,funhwXiyK:title||item.name,hoYMHLZcT:{src:item.image,alt:''},
        SU7ngX57n:'29 апр. 2026',w12qeWMIX:String(item.read)
      }),
      ...(name==='button' && {aaiTo1RIa:description,
        variant:el.closest('.case-section,.articles-home,.faq-section')?'pH0IoQr2W':'inaxu9QDw'}),
      ...(name==='number' && {variant:narrow.matches?'GhepvQZKw':'VnfZC0WQB',
        vjSSJTYsM:value,d8oB_ikvS:suffix,KVhY8VA7Z:description}),
      ...(name==='integration' && {variant:phone.matches?'ImnJ313WN':'aX0nCRttc',PZznxXVuw:{src,alt:''}}),
      ...(name==='video' && {variant:narrow.matches?'XSwLeUzG9':'N_Ga38ERt'}),
      ...(name==='features' && {vX7ZEk829:phone.matches?'column':'row'}),
      ...(name==='growth' && {NK7AheEea:.3,animated:false})
    });
    const stop=()=>{
      ++generation;
      cancelAnimationFrame(frame);
      dispose?.();
      instance?.destroy();
      instance=dispose=null;
    };
    const start=async()=>{
      const id=++generation;
      const {mount}=await import(/* @vite-ignore */ motionUrl);
      if(id!==generation) return;
      instance=mount(el,name);
      if(tabs[name]) dispose=bindTabs(el,name,draw);
      if(name==='faq') dispose=bindQuestions(el);
      if(icon && !shown && !reduce.matches){
        draw();
        frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
          shown=true;
          draw(still[name]);
        })});
      }else draw(icon || reduce.matches ? still[name] : undefined);
    };
    const refresh=()=>{
      stop();
      if(active && (keep||!document.hidden) && !(name==='button' && reduce.matches)) start();
    };
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.at(-1);
      const visible=entry.isIntersecting && (!icon || entry.intersectionRatio>=.5);
      if(keep && visible) observer.disconnect();
      if(visible!==active){active=visible;refresh()}
    },{threshold:icon?[0,.5]:0});
    observer.observe(name==='cursor' ? el.closest('.video-teaser') : el);
    reduce.addEventListener('change',refresh);
    if(card||['features','integration','subscribe'].includes(name))phone.addEventListener('change',refresh);
    if(card||['video','number'].includes(name))narrow.addEventListener('change',refresh);
    if(!keep) document.addEventListener('visibilitychange',refresh);
    return ()=>{
      observer.disconnect();
      reduce.removeEventListener('change',refresh);
      phone.removeEventListener('change',refresh);
      narrow.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
      ++generation;
      queueMicrotask(stop);
    };
  },[name,src,value,suffix,description,item,index]);
  return <div ref={host} className={'motion-scene scene-'+name}/>;
}

export function VideoTeaser(){
  const host=useRef(null);
  function move(e){
    const r=host.current.getBoundingClientRect();
    host.current.style.setProperty('--cursor-x',e.clientX-r.left+'px');
    host.current.style.setProperty('--cursor-y',e.clientY-r.top+'px');
  }
  return <section ref={host} className="video-teaser" onPointerMove={move}
    onKeyDown={e=>{
      if(e.key==='Escape'){
        const close=host.current.querySelector('.framer-i87l2b[tabindex]');
        close?.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
        close?.dispatchEvent(new KeyboardEvent('keyup',{key:'Enter',bubbles:true}));
      }
    }}>
    <Scene name="video"/>
    <div className="teaser-cursor" aria-hidden="true"><Scene name="cursor"/></div>
  </section>;
}

// The published entry effects share a 50% visibility threshold. Run the
// matching spring once per target, independent of the looping scenes.
export function useHomeEntries(){
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    if(media.matches)return;
    const targets=new Map(), playing=new Set();
    const logos=document.querySelector('.hero-logo-track');
    const ticker=new IntersectionObserver(([entry])=>{
      logos.style.animationPlayState=entry.isIntersecting?'running':'paused';
    });
    ticker.observe(logos);
    const add=(selector,kind,step=.1)=>document.querySelectorAll(selector).forEach((el,i)=>{
      targets.set(el,{kind,delay:i*step+(kind==='slide'?.2:0)});
      el.style.opacity='0';
    });
    add('.hero-copy>h1,.hero-copy>p','rise',.15);
    add('.hero-copy>.action','cta');
    add('.hero-services>span','service',.1);
    add('.hero-logos','logos');
    add('.provider-icons>span','slide');
    add('.product-benefits>div','short');
    add('.performance .metric-panel','fade');
    add('.approach-item','fade');
    add('.integration-logos>.motion-scene','fade',.05);
    for(const section of ['#product','.case-section','.performance','.approach','.features','#testimonials']){
      add(section+' .section-heading>*',['#product','.case-section'].includes(section)?'short':'fade');
    }
    const observer=new IntersectionObserver(entries=>{
      for(const {target,intersectionRatio} of entries){
        if(intersectionRatio<.5)continue;
        observer.unobserve(target);
        const {kind,delay}=targets.get(target);
        import(/* @vite-ignore */ motionUrl).then(({animate})=>{
          if(!targets.has(target))return;
          const spring=kind==='short'?{duration:.4,bounce:.2}:kind==='cta'?{duration:.6,bounce:.2}:{stiffness:400,mass:1,damping:kind==='slide'?67:65};
          const offset={service:.4,cta:.5,logos:.9}[kind]||0;
          const animation=animate(0,1,{type:'spring',delay:delay+offset,...spring,onUpdate:progress=>{
            target.style.opacity=String(progress);
            if(kind==='slide')target.style.translate=(progress-1)*50+'px 0';
            if(kind==='service')target.style.translate=(1-progress)*60+'px 0';
            if(kind==='rise'||kind==='cta')target.style.translate='0 '+(1-progress)*90+'px';
          }});
          playing.add(animation);
        }).catch(()=>{target.style.opacity=''});
      }
    },{threshold:.5});
    for(const target of targets.keys())observer.observe(target);
    function finish(){
      ticker.disconnect();
      observer.disconnect();
      for(const animation of playing)animation.stop();
      for(const target of targets.keys()){target.style.opacity='';target.style.translate=''}
      targets.clear();
      media.removeEventListener('change',finish);
    }
    media.addEventListener('change',finish);
    return finish;
  },[]);
}

export function ServiceVisual({kind}){
  return <div className="service-visual motion-service" aria-hidden="true"><Scene name={icons[kind]}/></div>;
}

export function useFooterLinks(){
  useEffect(()=>{
    const root=document.querySelector('.home-footer .footer-cols');
    if(!root)return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const motions=new Map();
    let active=true;
    const toggle=async event=>{
      const link=event.target.closest('a');
      if(!link||link.closest('.footer-social')||link.contains(event.relatedTarget))return;
      const {animate}=await import(/* @vite-ignore */ motionUrl);
      if(!active)return;
      const to=link.matches(':hover,:focus-visible')?1:0;
      motions.get(link)?.stop();
      const update=p=>link.style.setProperty('--shift',p);
      if(reduce.matches)return update(to);
      const from=Number(link.style.getPropertyValue('--shift'));
      motions.set(link,animate(from,to,{type:'spring',duration:.4,bounce:.2,onUpdate:update}));
    };
    const events=['pointerover','pointerout','focusin','focusout'];
    events.forEach(name=>root.addEventListener(name,toggle));
    return ()=>{
      active=false;
      events.forEach(name=>root.removeEventListener(name,toggle));
      motions.forEach(motion=>motion.stop());
    };
  },[]);
}

export function WorkflowCanvas(){
  const drag=useRef(null), offset=useRef([0,0]);
  function move(el,x,y){
    offset.current=[Math.max(-320,Math.min(320,x)),Math.max(-160,Math.min(160,y))];
    el.style.setProperty('--pan',offset.current.map(n=>n+'px').join(' '));
  }
  function press(e){
    if(e.pointerType!=='mouse'||!e.target.closest('.framer-Qeoyl'))return;
    drag.current=[e.clientX-offset.current[0],e.clientY-offset.current[1]];
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function key(e){
    if(e.target!==e.currentTarget)return;
    const step=e.shiftKey?40:12;
    const delta={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]}[e.key];
    if(!delta)return;
    e.preventDefault();
    move(e.currentTarget,offset.current[0]+delta[0],offset.current[1]+delta[1]);
  }
  return <div className="motion-workbench" role="region" aria-label="Схема процесса. Стрелки перемещают схему" tabIndex={0}
    onPointerDown={press} onPointerMove={e=>{if(drag.current)move(e.currentTarget,e.clientX-drag.current[0],e.clientY-drag.current[1])}}
    onLostPointerCapture={()=>{drag.current=null}} onKeyDown={key}>
    <Scene name="board"/>
  </div>;
}

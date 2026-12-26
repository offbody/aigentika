import React, {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {articleDetails,articles,images,integrations,media,projectDetails,projects,services} from './data';
import {policies} from './policies-ru';
import {faq} from './faq-ru';
import {heroLogos} from './hero-logos';
import './style.css';
import './pages.css';
import './fidelity.css';
import {Scene,useHomeEntries,useFooterLinks,ServiceVisual,WorkflowCanvas} from './HomeMotion';
import './home-motion.css';

const NAV=[['Главная','/'],['Тарифы','/pricing'],['О нас','/about'],['Проекты','/project'],['Статьи','/articles'],['Связаться','/contact']];
function usePath(){const [path,setPath]=useState(location.pathname);useEffect(()=>{const fn=()=>{setPath(decodeURI(location.pathname));window.scrollTo(0,0)};addEventListener('popstate',fn);return()=>removeEventListener('popstate',fn)},[]);return path}
function Link({to,children,className='',onClick,...props}){return <a href={to} className={className} {...props} onClick={e=>{onClick?.(e);if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||!to?.startsWith('/'))return;e.preventDefault();history.pushState(null,'',to);dispatchEvent(new PopStateEvent('popstate'))}}>{children}</a>}
function Mark(){return <svg className="mark" viewBox="0 0 32 40" fill="currentColor" aria-hidden="true"><path d="M24 0 4 17l8 1-5 20 21-20-9-1L24 0Z"/></svg>}
const referenceIconPaths={
  footerArrow:'M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z',
  donut:'M128,24a8,8,0,0,0-8,8V88a8,8,0,0,0,8,8,32,32,0,1,1-27.72,16,8,8,0,0,0-2.93-10.93l-48.5-28A8,8,0,0,0,37.92,76,104,104,0,1,0,128,24ZM48.09,91.1,83,111.26A48.09,48.09,0,0,0,80,128c0,1.53.08,3,.22,4.52L41.28,143A88.16,88.16,0,0,1,48.09,91.1Zm-2.67,67.31,39-10.44A48.1,48.1,0,0,0,120,175.32v40.31A88.2,88.2,0,0,1,45.42,158.41ZM136,215.63V175.32a48,48,0,0,0,0-94.65V40.36a88,88,0,0,1,0,175.27Z',
  bars:'M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z',
  pie:'M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z',
  line:'M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z',
  binoculars:'M237.22,151.9l0-.1a1.42,1.42,0,0,0-.07-.22,48.46,48.46,0,0,0-2.31-5.3L193.27,51.8a8,8,0,0,0-1.67-2.44,32,32,0,0,0-45.26,0A8,8,0,0,0,144,55V80H112V55a8,8,0,0,0-2.34-5.66,32,32,0,0,0-45.26,0A8,8,0,0,0,63,51.8L21.2,146.28a48.46,48.46,0,0,0-2.31,5.3,1.72,1.72,0,0,0-.07.21s0,.08,0,.11a48,48,0,0,0,90.32,32.51,47.49,47.49,0,0,0,2.9-16.59V96h32v71.83a47.49,47.49,0,0,0,2.9,16.59,48,48,0,0,0,90.32-32.51Zm-143.15,27a32,32,0,0,1-60.2-21.71l1.81-4.13A32,32,0,0,1,96,167.88V168h0A32,32,0,0,1,94.07,178.94ZM203,198.07A32,32,0,0,1,160,168h0v-.11a32,32,0,0,1,60.32-14.78l1.81,4.13A32,32,0,0,1,203,198.07Z',
  analysis:'M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM76,188a12,12,0,1,1,12-12A12,12,0,0,1,76,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,76,140Zm0-48A12,12,0,1,1,88,80,12,12,0,0,1,76,92Z',
  training:'M100,36a28,28,0,1,1,28,28A28,28,0,0,1,100,36ZM227.6,92.57A15.7,15.7,0,0,0,212,80H44a16,16,0,0,0-6.7,30.53l.06,0,53.89,23.73-21.92,83.3a16,16,0,0,0,7.9,20.91A15.83,15.83,0,0,0,84,240a16,16,0,0,0,14.44-9.06L128,180l29.58,51a16,16,0,0,0,29.07-13.35l-21.92-83.3,54-23.76A15.7,15.7,0,0,0,227.6,92.57Z',
  chats:'M232,96a16,16,0,0,0-16-16H184V48a16,16,0,0,0-16-16H40A16,16,0,0,0,24,48V176a8,8,0,0,0,13,6.22L72,154V184a16,16,0,0,0,16,16h93.59L219,230.22a8,8,0,0,0,5,1.78,8,8,0,0,0,8-8Zm-42.55,89.78a8,8,0,0,0-5-1.78H88V152h80a16,16,0,0,0,16-16V96h32V207.25Z',
  cards:'M224,104v96a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V104A16,16,0,0,1,48,88H208A16,16,0,0,1,224,104ZM56,72H200a8,8,0,0,0,0-16H56a8,8,0,0,0,0,16ZM72,40H184a8,8,0,0,0,0-16H72a8,8,0,0,0,0,16Z',
  user:'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z',
  robot:'M200,48H136V16a8,8,0,0,0-16,0V48H56A32,32,0,0,0,24,80V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32V80A32,32,0,0,0,200,48Zm16,144a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V80A16,16,0,0,1,56,64H200a16,16,0,0,1,16,16Zm-52-56H92a28,28,0,0,0,0,56h72a28,28,0,0,0,0-56Zm-24,16v24H116V152ZM80,164a12,12,0,0,1,12-12h8v24H92A12,12,0,0,1,80,164Zm84,12h-8V152h8a12,12,0,0,1,0,24ZM72,108a12,12,0,1,1,12,12A12,12,0,0,1,72,108Zm88,0a12,12,0,1,1,12,12A12,12,0,0,1,160,108Z',
  chatBubbles:'M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z',
  letterP:'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm8-136H104a8,8,0,0,0-8,8v80a8,8,0,0,0,16,0V152h24a36,36,0,0,0,0-72Zm0,56H112V96h24a20,20,0,0,1,0,40Z',
  infinity:'M248,128a56,56,0,0,1-95.6,39.6l-.33-.35L92.12,99.55a40,40,0,1,0,0,56.9l8.52-9.62a8,8,0,1,1,12,10.61l-8.69,9.81-.33.35a56,56,0,1,1,0-79.2l.33.35,59.95,67.7a40,40,0,1,0,0-56.9l-8.52,9.62a8,8,0,1,1-12-10.61l8.69-9.81.33-.35A56,56,0,0,1,248,128Z',
  xLogo:'M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z',
  linkedIn:'M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z',
  youtube:'M164.44,121.34l-48-32A8,8,0,0,0,104,96v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,145.05V111l25.58,17ZM234.33,69.52a24,24,0,0,0-14.49-16.4C185.56,39.88,131,40,128,40s-57.56-.12-91.84,13.12a24,24,0,0,0-14.49,16.4C19.08,79.5,16,97.74,16,128s3.08,48.5,5.67,58.48a24,24,0,0,0,14.49,16.41C69,215.56,120.4,216,127.34,216h1.32c6.94,0,58.37-.44,91.18-13.11a24,24,0,0,0,14.49-16.41c2.59-10,5.67-28.22,5.67-58.48S236.92,79.5,234.33,69.52Zm-15.49,113a8,8,0,0,1-4.77,5.49c-31.65,12.22-85.48,12-86,12H128c-.54,0-54.33.2-86-12a8,8,0,0,1-4.77-5.49C34.8,173.39,32,156.57,32,128s2.8-45.39,5.16-54.47A8,8,0,0,1,41.93,68c30.52-11.79,81.66-12,85.85-12h.27c.54,0,54.38-.18,86,12a8,8,0,0,1,4.77,5.49C221.2,82.61,224,99.43,224,128S221.2,173.39,218.84,182.47Z',
  instagram:'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z',
  star:'M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z'
};
function ReferenceIcon({name,className=''}){return <svg className={className} viewBox="0 0 256 256" focusable="false" aria-hidden="true"><path d={referenceIconPaths[name]}/></svg>}
function TestimonialMark({index}){const marks=[
  <><path opacity=".7" transform="translate(5.517 5.517)" d="M3.916 9.099C4.521 6.842 6.842 4.521 9.099 3.917L23.17.145c2.257-.605 3.597.735 2.992 2.992L22.391 17.21c-.605 2.256-2.925 4.576-5.182 5.181L3.136 26.162C.88 26.767-.46 25.428.145 23.17L3.917 9.099Z"/><path d="M3.916 9.099C4.521 6.841 6.841 4.521 9.098 3.916L23.17.145c2.257-.605 3.596.735 2.992 2.992l-3.771 14.072c-.606 2.257-2.925 4.577-5.183 5.182L3.137 26.162C.88 26.767-.46 25.428.145 23.17L3.917 9.099Z"/></>,
  <><path opacity=".8" d="M6.933 16a9.067 9.067 0 1 1 18.134 0 9.067 9.067 0 0 1-18.134 0ZM16 32c8.836 0 16-7.164 16-16S24.836 0 16 0 0 7.164 0 16s7.164 16 16 16Z"/><path opacity=".6" transform="translate(14.909 15.273)" d="M1.249 1.25a4.267 4.267 0 0 1 6.034 0l8.296 8.296a4.267 4.267 0 0 1-6.033 6.034L1.249 7.283a4.267 4.267 0 0 1 0-6.033Z"/><path transform="translate(18.545 18.909)" d="m0 5.945 5.269 5.269A16.07 16.07 0 0 0 11.349 5.226L6.123 0A10.69 10.69 0 0 1 0 5.945Z"/></>,
  <><path opacity=".8" d="M16 0C7.164 0 0 7.164 0 16s7.164 16 16 16c7.928 0 14.509-5.766 15.779-13.333h-.115A10.67 10.67 0 1 1 31.664 13.333h.115C30.509 5.766 23.927 0 16 0Z"/><path d="M0 16C0 7.164 7.164 0 16 0c7.928 0 14.509 5.766 15.779 13.333H20.996A10.67 10.67 0 0 0 0 16Zm0 0c0 8.836 7.164 16 16 16 7.928 0 14.509-5.766 15.779-13.333H20.996A10.67 10.67 0 0 1 0 16Z"/></>,
  <><path opacity=".8" transform="translate(23.908 1.471)" d="M0 0a31.25 31.25 0 0 1 3.406 14.227A31.24 31.24 0 0 1 0 28.454a16.19 16.19 0 0 0 8.463-14.227A16.19 16.19 0 0 0 0 0Z"/><path d="M16.627 1.425A3.29 3.29 0 0 0 13.397.047C5.787 1.367 0 8.002 0 15.991s5.787 14.625 13.397 15.945a3.29 3.29 0 0 0 3.23-1.378 25.16 25.16 0 0 0 4.614-14.567 25.16 25.16 0 0 0-4.614-14.566Z"/></>
];return <svg className="testimonial-mark" viewBox="0 0 32 32" aria-hidden="true">{marks[index]}</svg>}
function ActionGlyph(){const chevron=[[3,0],[6,0],[6,3],[9,3],[9,6],[12,6],[6,9],[9,9],[3,12],[6,12]],repeats=[-48,-36,-24,-12,0,12,24,36,48,60,72];return <span className="action-glyph" aria-hidden="true"><svg viewBox="0 0 30 15" overflow="visible" focusable="false"><g>{repeats.flatMap((offset,j)=>chevron.map(([x,y],i)=><rect key={`${j}-${i}`} x={x+offset} y={y} width="3" height="3"/>))}</g></svg></span>}
function ActionContent({children}){return <><span className="action-icon"><span className="action-hover-label" aria-hidden="true">{children}</span><ActionGlyph/></span><span className="action-label">{children}</span></>}
const HomePage=React.createContext(false);
function Button({to='/contact',children}){
  const home=React.useContext(HomePage);
  return <Link to={to} className={home?'action home-action':'action'} aria-label={home?children:undefined}>
    <ActionContent>{children}</ActionContent>
    {home && <Scene name="button" description={children}/>}
  </Link>
}
function Label({children}){return <div className="eyebrow"><span className="slashes"/> {children}</div>}
function ApproachIcon({kind}){const src={star:'/assets/approach-prime.svg',clarity:'/assets/approach-clarity.svg',cycles:'/assets/approach-cycles.svg'}[kind];return <img className={'approach-icon '+kind} src={src} alt="" width={kind==='clarity'?74:kind==='cycles'?55:56} height={kind==='clarity'?57:kind==='cycles'?73:70} aria-hidden="true"/>}
function Video({src,className='',poster,autoPlay=true}){
  const ref=useRef();
  useEffect(()=>{
    const v=ref.current, reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false;
    v.defaultMuted=true;
    v.muted=true;
    const gestures=['click','touchend','keydown'];
    const canPlay=()=>visible && !document.hidden && autoPlay && !reduce.matches;
    const stopRetry=()=>gestures.forEach(type=>document.removeEventListener(type,retry,true));
    function retry(){
      stopRetry();
      if(canPlay() && v.paused) play();
    }
    function play(){
      v.play().catch(error=>{
        // A blocked autoplay needs a real gesture, not a timer or a metadata event.
        if(error.name==='NotAllowedError' && canPlay() && v.paused){
          gestures.forEach(type=>document.addEventListener(type,retry,{capture:true,passive:true}));
        }
      });
    }
    const sync=()=>{
      v.autoplay=canPlay();
      if(v.autoplay){
        if(v.paused) play();
      }else{
        stopRetry();
        v.pause();
      }
    };
    const obs=new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;sync()});
    v.addEventListener('playing',stopRetry);
    obs.observe(v);
    document.addEventListener('visibilitychange',sync);
    reduce.addEventListener('change',sync);
    return ()=>{
      obs.disconnect();
      visible=false;
      sync();
      v.removeEventListener('playing',stopRetry);
      document.removeEventListener('visibilitychange',sync);
      reduce.removeEventListener('change',sync);
    };
  },[autoPlay,src]);
  return <video ref={ref} className={className} muted playsInline loop preload={poster?'none':'metadata'} poster={poster} src={src}/>;
}
function Header({light=false,home=false}){const today=new Date();const [open,setOpen]=useState(false),[sectionLight,setSectionLight]=useState(light);useEffect(()=>{let raf=0;const read=()=>{raf=0;const under=document.elementFromPoint(Math.min(220,innerWidth*.55),45);const pale=under?.closest('.case-section,.approach,.testimonials,.articles-home,.faq-section,.page-hero.pale,.pricing-main');setSectionLight(light||!!pale)};const onScroll=()=>{if(!raf)raf=requestAnimationFrame(read)};read();addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll)}},[light]);useEffect(()=>{const key=e=>{if(e.key==='Escape')setOpen(false)};addEventListener('keydown',key);document.body.classList.toggle('menu-open',open);return()=>{removeEventListener('keydown',key);document.body.classList.remove('menu-open')}},[open]);return <><header className={'topbar '+(home?'home-nav ':'')+(sectionLight?'topbar-dark':'')}><Link to="/" className="brand" onClick={()=>setOpen(false)} aria-label={home?"Aigentika — на главную":"На главную"}><img className="brand-logo" src="/assets/logo_bold.svg" alt={home?"":"Aigentika"}/>{home&&<span>Aigentika</span>}</Link><button type="button" className={'menu-toggle '+(open?'active':'')} onClick={()=>setOpen(x=>!x)} aria-label={open?'Закрыть меню':'Открыть меню'} aria-expanded={open}><i/><i/></button></header><div className={'menu-overlay '+(open?'visible':'')} aria-hidden={!open} inert={!open}><div className="menu-inner"><div className="menu-intro"><span>Aigentika 2026</span><h3>Подключайте свои данные к GPT, Claude, Perplexity, GigaChat и YandexGPT.</h3></div><div className="menu-side"><div className="menu-links"><Label>Быстрые ссылки</Label>{NAV.map(([n,p])=><Link key={p} to={p} onClick={()=>setOpen(false)}>{n} ↗</Link>)}</div><div className="menu-extras"><Label>Другие ссылки</Label><Link to="/policies/terms-conditions" onClick={()=>setOpen(false)}>Условия использования ↗</Link><Link to="/policies/privacy-policy" onClick={()=>setOpen(false)}>{home?'Конфиденциальность':'Политика конфиденциальности'} ↗</Link><a href="https://contra.com/sirdelani/work?r=sirdelani">Нанять через Contra ↗</a><a href="https://cal.com/delani-framer/15min-copy">Назначить звонок ↗</a><img src={images.building} alt="Современное золотистое здание"/><time dateTime={today.toLocaleDateString('sv-SE')}>{today.toLocaleDateString('ru-RU',{day:'numeric',month:'short',year:'numeric'})}</time><div className="menu-social"><a href="https://x.com/sirdelani" aria-label="Aigentika в X"><ReferenceIcon name="xLogo"/></a><a href="https://www.linkedin.com/in/delanipro/" aria-label="Aigentika в LinkedIn"><ReferenceIcon name="linkedIn"/></a><a href="https://youtube.com" aria-label="Aigentika на YouTube"><ReferenceIcon name="youtube"/></a><a href="https://instagram.com/sirdelani" aria-label="Aigentika в Instagram"><ReferenceIcon name="instagram"/></a></div></div></div></div></div></>}
function SectionHead({label,title,body,id,wide=false}){return <div id={id} className={'section-heading '+(wide?'wide':'')}><Label>{label}</Label><h2>{title}</h2>{body&&<p>{body}</p>}</div>}
function Reveal({text,compactText=''}){
  const ref=useRef();
  useEffect(()=>{
    const el=ref.current, media=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    function draw(){
      frame=0;
      const top=el.getBoundingClientRect().top;
      const progress=media.matches?1:Math.max(0,Math.min(1,(innerHeight*.75-top)/(innerHeight*.6)));
      const copy=[...el.querySelectorAll('.reveal-copy')].find(e=>e.getClientRects().length);
      if(!copy)return;
      const words=copy.children;
      let index=0;
      Array.from(words).forEach((word,w)=>{
        const chars=word.children;
        Array.from(chars).forEach((letter,j)=>{
          const phase=(progress*words.length-w)*chars.length-j;
          const opacity=index++<13?1:.2+.8*Math.max(0,Math.min(1,phase));
          letter.style.color='rgba(255,255,255,'+opacity+')';
        });
        index++;
      });
    }
    const queue=()=>{if(!frame)frame=requestAnimationFrame(draw)};
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){addEventListener('scroll',queue,{passive:true});queue()}
      else removeEventListener('scroll',queue);
    });
    observer.observe(el);
    addEventListener('resize',queue);
    media.addEventListener('change',queue);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',queue);removeEventListener('resize',queue);media.removeEventListener('change',queue)};
  },[]);
  const words=(value,prefix)=>value.split(' ').map((word,w)=><span className="word" key={`${prefix}-${w}`}>{[...word].map((c,i)=><span data-letter key={i}>{c}</span>)}{' '}</span>);return <p ref={ref} className="reveal"><span className="sr-only">{text}</span><span className="reveal-copy reveal-copy-default" aria-hidden="true">{words(text,'default')}</span>{compactText&&<span className="reveal-copy reveal-copy-compact" aria-hidden="true">{words(compactText,'compact')}</span>}</p>}
function Counter({value,suffix=''}){const ref=useRef(),raf=useRef(0),started=useRef(false);const [num,setNum]=useState(0);useEffect(()=>{const node=ref.current;if(!node)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting||started.current)return;started.current=true;observer.disconnect();if(reduced){setNum(value);return}const start=performance.now(),duration=1100;const frame=now=>{const elapsed=Math.min(1,(now-start)/duration),eased=1-(1-elapsed)**3;setNum(Math.round(value*eased));if(elapsed<1)raf.current=requestAnimationFrame(frame)};raf.current=requestAnimationFrame(frame)},{threshold:.2});observer.observe(node);return()=>{observer.disconnect();cancelAnimationFrame(raf.current)}},[value]);return <span ref={ref}>{num}{suffix}</span>}
function MetricIcon({kind}){const paths={coins:<><ellipse cx="12" cy="8" rx="7" ry="3"/><path d="M5 8v5c0 1.7 3.1 3 7 3s7-1.3 7-3V8M5 13v5c0 1.7 3.1 3 7 3 1.6 0 3-.2 4.2-.6"/><ellipse cx="20" cy="16" rx="7" ry="3"/><path d="M13 16v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></>,threads:<><path d="M21.5 10.5c-1-4-4-6.5-8.5-6.5-5.3 0-9 3.8-9 9s3.7 9 9 9c5.9 0 9-2.7 9-6.8 0-3.1-2.2-5.2-5.5-5.2-3.8 0-6.5 2.2-6.5 5.2 0 2.2 1.6 3.8 3.9 3.8 2.9 0 5-2.1 5-5.1 0-5.8-2.2-9.9-6.3-9.9"/></>,chart:<><path d="M4 23h24M6 20l6-7 5 4 9-11"/><path d="M20 6h6v6"/></>,handshake:<><path d="m3 14 6-6 5 2 3-2 8 7M7 18l4 4c1 1 2.5 1 3.5 0l1-1 1.5 1c1 .8 2.3.7 3.1-.2l5.9-6.3M2 11l4 4M26 11l4 4"/><path d="m12 13 3-3c1-1 2.5-1 3.5 0l2.5 2.5"/></>};return <svg viewBox="0 0 32 32" aria-hidden="true">{paths[kind]}</svg>}
const providerIcons=[['SMyO8DDP1JPIhoq2Ak1dNFDpGIo.png','Grok'],['ss2Osfd5P1AGF1NpgQhGgyGabA.png','Google Gemini'],['fQ71Xa5nLv0lmW62RjPI68rMDcU.png','OpenAI'],['Yhx5rRmY8EDv8iMIG0L554Xx3k.png','Perplexity']];
function ProviderIcons(){return <div className="provider-icons" aria-label="Поддерживаемые провайдеры ИИ">{providerIcons.map(([src,name])=><span key={src}><img src={'/assets/'+src} alt={name}/></span>)}</div>}
function FeaturesSection(){
  return <section id="features" className="features grid-section">
    <SectionHead label="Возможности продукта" title="Для автономной работы" body="Больше, чем чат-интерфейс. Aigentika даёт архитектуру для создания, тестирования и масштабирования корпоративных ИИ-агентов."/>
    <Scene name="features"/>
  </section>
}
function ProjectCards({limit=5,rows=false,dark=false,items=projects}){return <div className={(rows?'case-list':'projects-list')+(dark?' dark':'')}>{items.slice(0,limit).map((p,i)=><Link key={p.slug} to={'/project/'+p.slug} className={rows?'case-row':'project-card'}>{rows?<><div className="case-image"><img src={p.image} alt="" loading="lazy" width="720" height="480"/></div><div className="case-logo">{p.logo?<img src={p.logo} alt={p.name.split(' ')[0]} loading="lazy" width="240" height="80"/>:<span>{p.name.split(' ')[0]}</span>}</div><span className="case-year">//2026</span><div className="case-meta"><h3>{p.name}</h3><p>{p.text}</p></div><span className="case-arrow" aria-hidden="true">»</span></>:<><div className="project-image"><img src={p.image} alt="" loading="lazy" width="720" height="480"/></div><div className="project-meta"><span>//2026</span><h3>{p.name}</h3><p>{p.text}</p></div></>}</Link>)}</div>}
function ArticleCards({limit=5,listing=false,items=articles}){return <div className={'article-list'+(listing?' article-listing':'')}>{items.slice(0,limit).map((a,i)=><Link key={a.slug} className={'article-card article-'+i} to={'/articles/'+a.slug}><div className="article-image"><img src={a.image||images.article} loading="lazy" width="720" height="480" alt="Современное здание в персиковых и бирюзовых тонах"/></div><div className="article-info"><h3>{a.name}</h3><div className="meta"><span>29 АПР. 2026</span><span>{a.read} МИН ЧТЕНИЯ</span></div><p>{a.text}</p></div></Link>)}</div>}
function FAQ({motion=false}){const [cat,setCat]=useState('Обзор');const iconNames=['cards','user','robot','chatBubbles','letterP','infinity'];return <section className="faq-section grid-section"><div className="faq-heading"><Label>FAQ</Label><h2>Частые вопросы</h2><div className="faq-lead"><p>Всё о запуске, масштабировании и защите ИИ-агентов. Не нашли нужный ответ?</p><Button>Связаться</Button></div></div><div className="faq-content">{motion?<Scene name="faq"/>:<><div className="faq-tabs" role="tablist" aria-label="Категории частых вопросов">{Object.keys(faq).map(x=><button type="button" role="tab" aria-selected={cat===x} key={x} className={cat===x?'selected':''} onClick={()=>setCat(x)}>{x}</button>)}</div><div className="faq-items" key={cat}>{faq[cat].map(([q,a],i)=><details key={q} open={i===0}><summary><i aria-hidden="true"><ReferenceIcon name={iconNames[i]}/></i><span className="faq-question">{q}</span><b aria-hidden="true">+</b></summary><p>{a}</p></details>)}</div></>}</div></section>}
function Newsletter(){const home=React.useContext(HomePage);const [valid,setValid]=useState(false);const [value,setValue]=useState('');const [message,setMessage]=useState('');return <section className={'newsletter grid-section'+(home?' home-subscribe':'')}><Video className="newsletter-video" src={media.cta}/><div className="newsletter-shade"/><SectionHead label="Начать" title="Понимайте ИИ-системы глубже" body={home?'Каждую неделю — об автоматизации, ИИ и реальных проектах. Только практика.':'Еженедельные материалы об автоматизации, ИИ-процессах и реальных проектах. Только то, что работает.'}/><form onSubmit={e=>{e.preventDefault();setMessage('Демонстрационный режим: рассылка пока не подключена.')}}><input id="newsletter-email" name="email" autoComplete="email" required type="email" placeholder="Ваша почта" onInvalid={e=>{if(home)e.target.setCustomValidity(e.target.value?"Введите корректный адрес электронной почты.":"Укажите адрес электронной почты.")}} value={value} onChange={e=>{setValue(e.target.value);if(home){e.target.setCustomValidity("");setValid(e.target.validity.valid);setMessage('')}}} aria-label="Электронная почта"/><button type="submit" aria-label={home?'Получать рассылку · Подписаться':undefined}>{home?<><span>Подписаться</span><Scene name="subscribe" value={valid}/></>:'Подписаться'}</button><output>{message}</output></form></section>}
function MapPanel(){const [zoom,setZoom]=useState(16),[pos,setPos]=useState({x:0,y:0}),drag=useRef(null);const down=e=>{drag.current={x:e.clientX,y:e.clientY,start:pos};e.currentTarget.setPointerCapture(e.pointerId)};const move=e=>{if(!drag.current)return;setPos({x:drag.current.start.x+e.clientX-drag.current.x,y:drag.current.start.y+e.clientY-drag.current.y})};const up=e=>{drag.current=null;e.currentTarget.releasePointerCapture?.(e.pointerId)};const subs=['c','d','c','d','b','a','b','c','c','b','a','d','b','a','b','c','a','d','c','a'];const tiles=[];for(let y=21790;y<=21794;y++)for(let x=32743;x<=32746;x++){const i=(y-21790)*4+(x-32743);tiles.push(`https://${subs[i]}.basemaps.cartocdn.com/dark_all/16/${x}/${y}.png`)}return <aside className="contact-map" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{'--map-x':pos.x+'px','--map-y':pos.y+'px','--map-scale':Math.pow(2,zoom-16)}} aria-label="Интерактивная карта"><div className="map-tiles">{tiles.map(src=><img src={src} alt="" draggable="false" key={src}/>)}</div><div className="map-marker"/><div className="map-zoom"><button type="button" onClick={e=>{e.stopPropagation();setZoom(z=>Math.min(18,z+1))}} aria-label="Приблизить">+</button><button type="button" onClick={e=>{e.stopPropagation();setZoom(z=>Math.max(13,z-1))}} aria-label="Отдалить">−</button></div><small className="map-credit">Leaflet | © OSM © CARTO</small></aside>}
function HomeFooter(){
  useFooterLinks();
  const links=[
    ['Быстрые ссылки',['Главная','/'],['Тарифы','/pricing'],['Проекты','/project'],['Статьи','/articles']],
    ['Компания',['О нас','/about'],['Связаться','/contact'],['Заказать звонок','https://cal.com/delani-framer/15min-copy'],['Другие шаблоны','https://delani.pro/templates']],
    ['Документы',['Условия','/policies/terms-conditions'],['Конфиденциальность','/policies/privacy-policy']]
  ];
  return <footer className="footer home-footer">
    <Link to="/" className="footer-emblem" onClick={()=>window.scrollTo(0,0)}><img src="/assets/logo_bold.svg" alt="Aigentika"/></Link>
    <div className="footer-cols">{links.map(([title,...items])=>
      <div key={title}><Label>{title}</Label>{items.map(([label,url])=>
        <Link key={url} to={url}><ReferenceIcon name="footerArrow"/><span>{label}</span></Link>
      )}</div>)}
      <div className="footer-social">{[
        ['X','xLogo','https://x.com/sirdelani'],['LinkedIn','linkedIn','https://www.linkedin.com/in/delanipro/'],
        ['YouTube','youtube','https://youtube.com'],['Instagram','instagram','https://instagram.com/sirdelani']
      ].map(([label,icon,url])=><a key={url} href={url} aria-label={'Aigentika в '+label}><ReferenceIcon name={icon}/></a>)}</div>
    </div>
    <p className="footer-end">©2026 Aigentika. Все права защищены.</p>
  </footer>;
}
function Footer(){return <footer className="footer"><div className="footer-cols"><div><Label>Быстрые ссылки</Label>{[['Главная','/'],['Тарифы','/pricing'],['Проекты','/project'],['Статьи','/articles']].map(([a,b])=><Link key={a} to={b}>{a}</Link>)}</div><div><Label>Компания</Label><Link to="/about">О нас</Link><Link to="/contact">Связаться</Link><a href="https://cal.com/delani-framer/15min-copy">Назначить звонок</a><a href="https://delani.pro/templates">Другие шаблоны</a></div><div><Label>Документы</Label><Link to="/policies/terms-conditions">Условия использования</Link><Link to="/policies/privacy-policy">Политика конфиденциальности</Link></div><div className="footer-social"><a href="https://x.com/sirdelani" aria-label="Aigentika в X"><ReferenceIcon name="xLogo"/></a><a href="https://www.linkedin.com/in/delanipro/" aria-label="Aigentika в LinkedIn"><ReferenceIcon name="linkedIn"/></a><a href="https://instagram.com/sirdelani" aria-label="Aigentika в Instagram"><ReferenceIcon name="instagram"/></a></div></div><p className="footer-end">©2026 Aigentika. Все права защищены.</p></footer>}
function PerformanceSection(){
  return <section className="performance grid-section">
    <SectionHead label="Статистика продукта" title="Оптимизировано для производительности" body="Контролируйте работу системы в реальном времени: точность агентов, задержку серверов и эффективность токенов."/>
    <div className="metric-grid">
      {[
        ['system','donut','Нагрузка системы','98.7%','Активная нейронная обработка'],
        ['sla','bars','Ответ SLA','99.99%','Мониторинг доступности в мире'],
        ['token','pie','Использование токенов','8.4M','Месячный объём обработки'],
        ['growth','line','Вектор роста','99.98%','Рост эффективности за 30 дней']
      ].map(([name,icon,title,percent,description])=>
        <article className={'metric-panel metric-'+name} key={name}>
          <div className="metric-heading"><span className="metric-icon"><ReferenceIcon name={icon}/></span><h3>{title}</h3><b>{percent}</b></div>
          <p>{description}</p>
          <Scene name={name}/>
          {name==='token' && <div className="metric-token-meta">
            <div><Counter value={152}/><small>ВСЕГО ЗАПРОСОВ</small></div>
            <div><Counter value={115}/><small>АКТИВНЫЕ УЗЛЫ</small></div>
          </div>}
          {name==='growth' && <><strong><Counter value={82} suffix="%"/></strong><small>ЧИСТЫЙ РОСТ</small>
            <div className="metric-growth-footer"><span>Оптимизируем веса модели для результата.</span><Button>Запросить демо</Button></div></>}
        </article>)}
    </div>
  </section>
}
function Home(){useHomeEntries();return <HomePage.Provider value={true}><section className="hero"><div className="hero-media" aria-hidden="true"><Video className="hero-video" src={media.hero} poster="/assets/hero-poster.webp"/></div><div className="hero-shade"/><div className="hero-grid"/><div className="hero-intro"><div className="hero-services"><span>Корпоративный AI</span><span>Цифровые сотрудники</span><span>AI-агенты / AI-ассистенты</span><span>AI-безопасность</span></div>
  <div className="hero-logos">
    <div className="hero-logo-track">
      {[0,1].map(loop=>heroLogos.map(({file,alt,width,height,offset=0})=>
        <img key={loop+file} src={'/assets/companies/'+file} alt={loop?'':alt}
          width={width} height={height} style={{top:offset}}/>
      ))}
    </div>
  </div>
</div><div className="hero-copy"><h1>Будущее с искуственным интеллектом</h1><p>Запускайте ИИ-агентов и автоматизируйте сложные процессы. Масштабируйте ИИ вместе с Aigentika.</p><Button>Создать процесс</Button></div></section>
<div className="home-dark-stack">
<section className="intro grid-section"><div className="intro-body"><ProviderIcons/><Reveal text="Интегрируйтесь с ведущими нейронными моделями. Подключайте свои данные к GPT, Claude, Qwen, GigaChat и YandexGPT локально, и в облаке. Создавайте агентов, которые понимают контекст."/><p>Раскройте потенциал процессов на базе LLM. Наша инфраструктура обеспечивает низкую задержку и точный результат каждого запроса.</p></div></section>
<section className="services grid-section"><div className="service-gallery">{services.map(([name,desc],i)=><article className="service-card" key={name}><ServiceVisual kind={i}/><div className="service-copy"><h3>{name}</h3><p>{desc}</p></div></article>)}</div></section>
<section className="stats grid-section"><div className="stats-title"><Label>Статистика</Label><h3>Измеримый эффект каждого внедрения. Мы оцениваем успех по скорости и масштабу интеллектуальных операций.</h3><Button to="/about">Смотреть отчёт</Button></div><div className="stat-list">
  <div><Scene name="number" value={12} suffix="ms" description="Средняя задержка инференса в реальном времени."/></div>
  <div><Scene name="number" value={10} suffix="x" description="Ускорение обработки ручных задач."/></div>
  <div><Scene name="number" value={99} suffix="%" description="Доступность критической инфраструктуры."/></div>
</div></section>
<section className="video-teaser" aria-hidden="true" inert>
  <Video src={media.services} className="teaser-video"/>
  <img src="/assets/logo_bold.svg" alt="" className="teaser-emblem"/>
</section>
</div>
<section id="case-studies" className="case-section grid-section"><SectionHead label="Кейсы" title="Проверенные ИИ-решения" body="Вместе с лидерами отраслей мы внедряем ИИ-агентов, которые решают сложные операционные задачи и дают измеримый рост."/><div className="motion-projects">{projects.slice(0,3).map((item,index)=>
  <Link key={item.slug} to={'/project/'+item.slug} aria-label={item.name}>
    <Scene name="project" item={item} index={index}/>
  </Link>)}</div><div className="section-action"><Button to="/project">Все проекты</Button></div></section>
<section id="product" className="product grid-section"><SectionHead label="Наш продукт" title="Логика в масштабе" body="Проектируйте, запускайте и управляйте сложными ИИ-процессами в наглядном визуальном интерфейсе — без сложного программирования."/><WorkflowCanvas/><div className="product-benefits">{[['Бесконечный холст','Создавайте многошаговое поведение агентов на точной сетке, перетаскивая триггеры, условия и действия.','canvas'],['Автономное выполнение','Запускайте сложные деревья решений без ручного вмешательства — ветвление и восстановление обрабатываются автоматически.','autonomy'],['Сквозное шифрование','Каждый узел и передача данных защищены на корпоративном уровне, а поток информации остаётся под вашим контролем.','encryption'],['Готовый стек','Подключайте ключевые платформы и внутренние сервисы через безопасные интеграции, готовые к росту нагрузки.','stack']].map(([a,b,icon])=><div key={a}><img className="product-benefit-icon" src={'/assets/product-benefit-'+icon+'.svg'} alt="" width="55" height="55"/><h3>{a}</h3><p>{b}</p></div>)}</div></section>
<PerformanceSection/>
<section id="approach" className="approach grid-section"><div className="approach-media"><Video src={media.approach}/></div><div className="approach-content"><SectionHead label="Наш подход" title="Создано надолго" body="Мы не просто пишем код, а проектируем интеллектуальные экосистемы, сочетая строгую проверку с быстрыми циклами запуска."/>{[['Точная логика','Настраиваем модели так, чтобы агенты стабильно выдавали точные результаты.','star'],['Полная прозрачность','Показываем, как ИИ обрабатывает, индексирует и извлекает ваши данные.','clarity'],['Быстрые циклы','Готовые фреймворки позволяют перейти от прототипа к запуску за несколько недель.','cycles']].map(([n,t,icon])=><div className="approach-item" key={n}><ApproachIcon kind={icon}/><h3>{n}</h3><p>{t}</p></div>)}</div></section>
<FeaturesSection/>
<section className="integrations grid-section"><Label>Интеграции</Label><Reveal text="Aigentika соединяет данные с рабочими инструментами — от Slack до GitHub — и размещает агентов там, где работает команда." compactText="Aigentika соединяет данные с инструментами — от Slack до GitHub — и внедряет агентов в процессы."/><div className="integration-logos">{integrations.map(src=><Scene name="integration" key={src} src={src}/>)}</div></section>
<section id="testimonials" className="testimonials grid-section home-reviews"><Scene name="reviews"/></section>
<section className="articles-home grid-section"><SectionHead label="Статьи" title="О нейронной логике" body="Разбираем архитектуру ИИ, автоматизацию агентов и будущее корпоративного интеллекта."/><div className="motion-articles">{articles.slice(0,3).map((item,index)=>
  <Link key={item.slug} to={'/articles/'+item.slug} aria-label={item.name}>
    <Scene name="article" item={item} index={index}/>
  </Link>)}</div><div className="section-action"><span>Все наши статьи собраны в одном месте.</span><Button to="/articles">Все статьи</Button></div></section><FAQ motion/><Newsletter/><HomeFooter/></HomePage.Provider>}
function PageHero({label,title,text,light=false,className=''}){return <div className={'page-hero '+(light?'pale ':'')+className}><Label>{label}</Label><h1>{title}</h1>{text&&<p>{text}</p>}</div>}
const aboutValues=[
  ['Быстрый запуск','Переходите от идеи к продакшену за недели с помощью структурированных фреймворков.'],
  ['Автоматизация процессов','Заменяйте ручные операции непрерывными процессами на базе ИИ.'],
  ['Интегрированные системы','Бесшовно соединяйте ИИ с инструментами, данными и внутренними процессами.'],
  ['Индивидуальные решения','Каждая система создаётся вокруг ваших процессов, а не универсального шаблона.'],
];
const aboutImages=[
  '/assets/PyrgbIwjD0R8PqOfZt2t4AeYjLk.jpg',
  '/assets/HWaOf3yfKX1yvbcqbwr5TcT3aN4.jpg',
  '/assets/Yu52cuR8rXlt0dMZtOxc8V6PvMg.jpg',
  '/assets/boDMy8yYOr2THDtpReC0JaqPR4.jpg',
];
const aboutAlts=['Абстрактная оранжево-чёрная текстура.','Снежные горы над ярким ледниковым озером.','Красные скалы под снегом и ясным небом.','Солнечный свет в каньоне'];
const clientAvatars=['5ayBNxwnsxdoDNf7pwbTcwvA8','3cG5mZyNMQB917QJeP5SCia82g','aNZJ47zv6cozaRJLZ0ofi7SmVKk','0hxvydnieWzodHBwzjYmCr4zRuI'];
const team=[['Sofia Mercer','Руководитель ИИ-исследований','8k7FcfFSjgocOslFu94p0ih1UY'],['Lena Brandt','Архитектор ML-систем','FnCj7jgTvcpKSt0CUVIqbyiS9o'],['Daniel Owusu','Ведущий ИИ-инженер','BbqpJjnldDFDulJFBarqs7wJpFk'],['Carla Voss','ИИ-стратегия Director','OrsgMbvM0AZiEvhgHFZUJM2g']];
function TestimonialsBlock(){return <section id="testimonials" className="testimonials grid-section"><SectionHead label="Отзывы" title="Нам доверяют первопроходцы" body="От быстрорастущих стартапов до корпоративных лабораторий — эту инфраструктуру выбирают команды, создающие новое поколение ИИ."/><div className="quote-grid">{[['Vertex Labs','Инфраструктура, которая масштабируется','Надёжность системы впечатляет. Мы перенесли весь нейронный конвейер без минуты простоя для пользователей.'],['FlowState AI','Сэкономили месяцы разработки','Вместо создания логики с нуля мы использовали готовую основу и за несколько недель вышли от прототипа к глобальному запуску.'],['Neural Sync','Точность каждого вывода','Инструменты наблюдения позволяют контролировать точность агентов в реальном времени и стали важной частью оценки моделей.'],['Sentinel Ops','Корпоративный уровень по умолчанию','Узловой редактор изменил нашу работу: теперь даже коллеги без технического опыта участвуют в проектировании поведения агентов.']].map(([a,b,c])=><article key={a}><small>{a}</small><h3>{b}</h3><div>★★★★★</div><p>{c}</p></article>)}</div></section>}
function ArticlesBlock(){return <section className="articles-home grid-section"><SectionHead label="Статьи" title="Материалы об интеллектуальных системах" body="Разбираем архитектуру ИИ, автоматизацию агентов и будущее корпоративного интеллекта."/><ArticleCards limit={3}/><div className="section-action"><Button to="/articles">Все статьи</Button></div></section>}
function About(){return <div className="about-page"><PageHero label="О нас" title="Создаём ИИ-системы для современных команд" text="Проектируем, создаём и запускаем ИИ-системы, которые автоматизируют операции, улучшают решения и дают измеримый бизнес-результат." light className="about-hero"/><section className="about-carousel" aria-label="Визуальный архив Aigentika"><div className="about-track">{aboutImages.map((src,i)=><img key={src} src={src} alt={aboutAlts[i]}/>)}</div></section><section className="about-intro grid-section"><p>Aigentika — студия ИИ-систем, превращающая сложные процессы в интеллектуальную масштабируемую автоматизацию. Мы работаем с командами, которым нужны не эксперименты, а надёжные решения с понятной бизнес-ценностью.</p><div className="about-value-grid">{aboutValues.map(([name,desc],i)=><article key={name}><span>//0{i+1}</span><div className="value-symbol" aria-hidden="true"><i/><i/><i/></div><h3>{name}</h3><p>{desc}</p></article>)}</div></section><section className="about-mission grid-section"><SectionHead label="Наша миссия" title="Создаём на основе машинного интеллекта" body="Вместе с амбициозными командами проектируем и масштабируем ИИ-системы, создающие ценность с первого дня."/><div className="mission-grid"><article className="mission-clients"><div className="mission-avatars">{clientAvatars.map(x=><img key={x} src={`/assets/${x}.png`} alt=""/>)}</div><Label>Клиенты по всему миру</Label><h3>Нам доверяют стартапы и корпорации на четырёх континентах.</h3></article><article className="mission-stat"><strong>8 лет</strong><h3>Сокращаем путь до результата, объединяя проверенные ИИ-стеки с отраслевой экспертизой.</h3></article><article className="mission-frameworks"><Label>12 ключевых ИИ-фреймворков</Label><h3>Запустите первую интеллектуальную систему менее чем за 30 дней.</h3><Button>Начать</Button></article><p className="mission-copy">Восемь лет мы работаем на переднем крае прикладного ИИ: создаём рекомендательные движки, автоматизацию и системы принятия решений для финтеха, медицины и логистики. Без хайпа и чёрных ящиков — только работающие системы. Каждый проект начинается с глубокого аудита данных и процессов.</p></div></section><section className="about-team grid-section"><SectionHead label="Наша команда" title="Люди, стоящие за интеллектом" body="Небольшая команда ИИ-инженеров, исследователей и стратегов, увлечённых созданием действительно работающих систем."/><div className="team-grid">{team.map(([name,role,image],i)=><article key={name}><img src={`/assets/${image}.png`} alt=""/><span>0{i+1}</span><h3>{name}</h3><p>{role}</p><a href="https://www.linkedin.com/in/delanipro/" aria-label={`${name} в LinkedIn`}>in</a></article>)}</div><div className="team-cta"><p>Мы ищем любознательных создателей, которые действуют быстро и мыслят глубоко. Если это про вас — будем рады познакомиться.</p><Button>Откликнуться</Button></div></section><TestimonialsBlock/><ArticlesBlock/><FAQ/><Newsletter/><Footer/></div>}
const plans=[['Старт','Для небольших команд, которым нужно автоматизировать ключевые процессы и быстро проверить ИИ-сценарии.',1500],['Рост','Для растущих команд, готовых внедрить ИИ в операционную работу и повысить эффективность.',3000],['Корпоративный','Для компаний, которым нужны продвинутые ИИ-системы, интеграции и индивидуальная оптимизация.',8000]];
function Pricing(){const [year,setYear]=useState(false);return <><PageHero label="Тарифы" title="Гибкие тарифы для масштабирования ИИ" text="Создавайте и запускайте ИИ-системы, которые автоматизируют процессы, повышают эффективность и обеспечивают измеримый рост." light className="pricing-hero"/><section className="pricing-main"><div className="pricing-top"><div className="billing" role="group" aria-label="Период оплаты"><span>МЕСЯЦ</span><button type="button" className={year?'selected':''} onClick={()=>setYear(x=>!x)} aria-pressed={year}><i/></button><span>ГОД</span></div>{plans.map(([n,d,p],i)=><article className={'plan '+(i===1?'featured':'')} key={n}><div className="plan-title"><span className="plan-icon" aria-hidden="true">◴</span><h2>{n}</h2></div><p>{d}</p><div className="plan-price">${(year?[16000,33000,90000][i]:p).toLocaleString()}<small>/{year?'ГОД':'МЕСЯЦ'}</small></div><Button>Начать</Button></article>)}</div><div className="comparison"><div className="comparison-label"><Label>Возможности</Label>{['Создание ИИ-процессов','Развёрнутые ИИ-агенты','Интеграции','Автоматизации'].map(x=><span key={x}>{x}</span>)}<Label>Функции</Label>{['Обработка естественного языка','Автоматизация внутренних инструментов','ИИ для поддержки клиентов','Системы генерации лидов'].map(x=><span key={x}>{x}</span>)}<Label>Поддержка и запуск</Label>{['Онбординг и настройка','Еженедельные отчёты','Приоритетная поддержка','Выделенный ИИ-инженер'].map(x=><span key={x}>{x}</span>)}</div>{[['2 / месяц','1 активный','2 системы','Базовый'],['5 / месяц','3 активных','6 систем','Расширенный'],['Без ограничений','Индивидуальный масштаб','Без ограничений','Полный стек']].map((col,i)=><div className={'comparison-col '+(i===1?'featured':'')} key={i}>{col.map(x=><span key={x}>{x}</span>)}{Array.from({length:8},(_,k)=><span key={k}>✓</span>)}</div>)}</div></section><FAQ/><Newsletter/><Footer/></>}
function Projects(){return <div className="projects-page"><PageHero label="Кейсы" title="ИИ-системы, которые мы создали и запустили" text="Изучите реальные проекты автоматизации, ИИ-агентов и индивидуальных процессов, созданные для конкретных задач и измеримого результата." className="project-hero"/><section className="project-listing grid-section"><ProjectCards rows dark/></section><Newsletter/><Footer/></div>}
function Articles(){return <div className="articles-page"><PageHero label="Все статьи" title="Идеи, формирующие будущее ИИ-систем" text="Практические материалы об автоматизации, интеллектуальных процессах, продуктовой стратегии и системах, ускоряющих современные команды." className="articles-hero"/><section className="articles-listing grid-section"><ArticleCards listing/></section><Newsletter/><Footer/></div>}
function richNode(node,key='rich'){if(node==null)return null;if(typeof node==='string'||typeof node==='number')return node;if(!Array.isArray(node))return null;if(node[0]===1)return <React.Fragment key={key}>{node.slice(1).map((child,i)=>richNode(child,key+'-'+i))}</React.Fragment>;if(node[0]===5)return node[1];if(node[0]!==4)return null;const allowed=new Set(['p','h2','h3','h4','ul','ol','li','strong','em','a','blockquote']),tag=allowed.has(node[1])?node[1]:'span',source=node[2]||{},props={key,dir:source.dir};if(tag==='a'&&source.href)props.href=source.href;return React.createElement(tag,props,node.slice(3).map((child,i)=>richNode(child,key+'-'+i)))}
function ProjectDetail({slug}){const p=projectDetails.find(project=>project.slug===slug);if(!p)return <Missing/>;const related=projects.filter(project=>project.slug!==slug),metricIcons=['coins','threads','chart','handshake'];return <div className="project-detail-page"><section className="project-detail-hero grid-section" style={{'--project-hero-image':`url(${p.preview})`}}><div className="project-hero-bg" aria-hidden="true"/><div className="project-hero-lines" aria-hidden="true"><i/><i/><i/></div><div className="project-hero-content"><div className="project-hero-title"><img src={p.logo} alt=""/><h1>{p.name}</h1></div><p>{p.description}</p></div></section><section className="project-metrics">{p.metrics.map((metric,i)=><article key={metric.description}><div className="project-metric-icon"><MetricIcon kind={metricIcons[i]}/></div><div className="project-metric-copy"><strong>{metric.prefix}<Counter value={metric.value} suffix={metric.suffix}/></strong><p>{metric.description}</p></div></article>)}</section><section className="project-detail-body"><div className="project-detail-main"><section className="project-intro-copy"><blockquote>{p.quote}</blockquote><div className="project-author"><b>{p.person}</b><span>{p.role}</span></div><p>{p.paragraphs[0]}</p></section><section className="project-gallery-stack"><div><img src={p.images[0]} alt="" loading="lazy"/><img src={p.images[1]} alt="" loading="lazy"/></div><img src={p.images[2]} alt="" loading="lazy"/></section><section className="project-copy-pair"><p>{p.paragraphs[1]}</p><p>{p.paragraphs[2]}</p></section><div className="project-center-image"><img src={p.images[3]} alt="" loading="lazy"/></div><section className="project-outcome"><ul>{p.bullets.map(item=><li key={item}><span>✓</span>{item}</li>)}</ul><div><h2>{p.closing[0]}</h2><p>{p.closing[1]}</p></div></section><section className="project-final-images"><img src={p.images[4]} alt="" loading="lazy"/><img src={p.images[5]} alt="" loading="lazy"/></section></div><aside className="project-facts">{Object.entries(p.facts).map(([key,value])=><div key={key}><small>{key==='website'?'Сайт проекта':key}</small><b>{value}</b></div>)}</aside></section><section className="more-work grid-section"><SectionHead label="Кейсы" title="Другие проекты" body="Вместе с лидерами отраслей мы внедряем ИИ-агентов, которые решают сложные операционные задачи и дают измеримый рост."/><ProjectCards limit={3} items={related}/><div className="section-action"><Button to="/project">Все проекты</Button></div></section><Newsletter/><Footer/></div>}
function ArticleDetail({slug}){const a=articleDetails.find(article=>article.slug===slug);if(!a)return <Missing/>;const related=articles.filter(article=>article.slug!==slug);return <div className="article-detail-page"><section className="article-detail-hero grid-section" style={{'--article-hero-image':`url(${a.image})`}}><div className="article-hero-bg" aria-hidden="true"/><div className="article-hero-content"><Label>Статья</Label><h1>{a.title}</h1><p>{a.description}</p><div className="article-detail-meta"><span><i aria-hidden="true">◷</i>{a.duration} мин.</span><span><i aria-hidden="true">□</i>5 мая 2026</span></div></div></section><section className="article-detail-layout"><article className="article-detail-body"><div className="article-lead"><h4>{a.intro}</h4></div><div className="article-rich">{richNode(a.content)}</div></article></section><section className="more-work grid-section"><SectionHead label="Другие статьи" title="Читайте другие статьи" body="Разбираем архитектуру ИИ, автоматизацию агентов и будущее корпоративного интеллекта."/><ArticleCards limit={3} items={related}/><div className="section-action"><Button to="/articles">Все статьи</Button></div></section><Newsletter/><Footer/></div>}
const cities=['Москва','Санкт-Петербург','Новосибирск','Екатеринбург','Казань','Нижний Новгород','Красноярск','Самара','Ростов-на-Дону','Краснодар','Другой город'];
const budgets=['До 200 000 ₽','200 000–500 000 ₽','500 000–1 000 000 ₽','Свыше 1 000 000 ₽','Без ограничений'];
function Contact(){
  const [valid,setValid]=useState(false);
  const [sent,setSent]=useState(false);
  function validate(e){
    const field=e.target;
    field.setCustomValidity('');
    if(field.required && !field.value.trim()){
      field.setCustomValidity({name:'Укажите имя.',email:'Укажите адрес электронной почты.',location:'Выберите город.',budget:'Выберите бюджет.'}[field.name]);
    }else if(field.validity.typeMismatch){
      field.setCustomValidity('Введите корректный адрес электронной почты.');
    }
  }
  function update(e){
    validate(e);
    setValid(e.currentTarget.matches(':valid'));
    setSent(false);
  }
  return <><section className="contact-page">
    <div className="contact-left">
      <PageHero label="Связаться с нами" title="Запросить демо" text="Расскажите о задаче. Подберём ИИ-систему и покажем, как она поможет вашей команде."/>
      <form className="contact-form" onInvalid={validate} onChange={update}
        onSubmit={e=>{e.preventDefault();setSent(true)}}>
        <label><span>Имя</span><div className="contact-control">
          <input required name="name" autoComplete="name" placeholder="Иван Петров"/>
        </div></label>
        <label><span>Электронная почта</span><div className="contact-control">
          <input required type="email" name="email" autoComplete="email" placeholder="ivan.petrov@mail.ru"/>
        </div></label>
        {[[ 'location','Город',cities ],[ 'budget','Бюджет',budgets ]].map(([name,label,options])=>
          <label key={name}><span>{label}</span><div className="contact-control contact-select">
            <select name={name} required defaultValue="">
              <option value="" disabled>Выберите…</option>
              {options.map(option=><option key={option}>{option}</option>)}
            </select>
          </div></label>)}
        <label><span>Сообщение</span><div className="contact-control">
          <textarea name="message" placeholder="Введите сообщение…"/>
        </div></label>
        <div className="contact-submit">
          <button type="submit" aria-label="Отправить">
            <span>Отправить</span>
            <Scene name="subscribe" value={valid} description="Отправить"/>
          </button>
        </div>
        {sent&&<output role="status">Демонстрационный режим. Данные проверены и никуда не отправлены.</output>}
      </form>
    </div>
    <div className="contact-image"><img src="/assets/aigentika-contact.png" width="1087" height="1447" alt=""/></div>
  </section><Newsletter/><Footer/></>
}
function PolicyText({paragraphs=[],bullets=[],after=[]}){return <>{paragraphs.map(text=><p key={text}>{text}</p>)}{bullets.length>0&&<ul>{bullets.map(text=><li key={text}>{text}</li>)}</ul>}{after.map(text=><p key={text}>{text}</p>)}</>}
function PolicySection({section}){return <section className="policy-section"><h2>{section.title}</h2><PolicyText {...section}/>{section.groups?.map(group=><div className="policy-subsection" key={group.title}><h3>{group.title}</h3><PolicyText {...group}/></div>)}</section>}
function Policy({type}){const policy=policies[type];return <div className="policy-page"><section className="policy-hero grid-section"><div><Label>Документы</Label><h1>{policy.title}</h1><p><span>ОБНОВЛЕНО —</span> {policy.updated}</p></div></section><article className="policy-content grid-section">{policy.intro.map(text=><p className="policy-intro" key={text}>{text}</p>)}{policy.sections.map(section=><PolicySection section={section} key={section.title}/>) }<section className="policy-section policy-ack"><h2>Подтверждение</h2><p>{policy.acknowledgement}</p></section></article><FAQ/><Newsletter/><Footer/></div>}
function Missing(){return <><div className="missing"><Label>404</Label><h1>Страница не найдена</h1><Button to="/">На главную</Button></div><Footer/></>}
function App(){const path=usePath(),light=['/about','/pricing','/policies/terms-conditions','/policies/privacy-policy'].includes(path);useEffect(()=>{document.title=path==='/contact'?'Запросить демо — Aigentika':path==='/'?'Aigentika — ИИ-системы':`${path.split('/').filter(Boolean).map(s=>s.replaceAll('-',' ')).join(' — ')} — Aigentika — ИИ-системы`},[path]);let content=path==='/'?<Home/>:path==='/about'?<About/>:path==='/pricing'?<Pricing/>:path==='/project'?<Projects/>:path==='/articles'?<Articles/>:path==='/contact'?<Contact/>:path.startsWith('/project/')?<ProjectDetail slug={decodeURI(path.split('/').pop())}/>:path.startsWith('/articles/')?<ArticleDetail slug={decodeURI(path.split('/').pop())}/>:path==='/policies/privacy-policy'?<Policy type="privacy"/>:path==='/policies/terms-conditions'?<Policy type="terms"/>:<Missing/>;return <><Header light={light} home={path==='/'}/><main key={path}>{content}</main></>}

export {App};
if(typeof document!=='undefined') createRoot(document.getElementById('root')).render(<App/>);

import {readFileSync, existsSync} from 'node:fs';
import {faq,homeOverview} from '../src/faq-ru.js';

// Pinned Framer export from the project's asset archive. Keep its factories
// and matching renderer together. Never initialise the router or the CMS.
const assets = new URL('../public/assets/', import.meta.url);
const source = new URL('hCRRNw-rCAmvXyrWZSZyJZcnHSIQET1HiWGf-XGg_Lg.BTcxVj7w.mjs',assets);
const filename = 'assets/home-motion.mjs';
const shared = 'assets/home-icons.mjs';
const counters = 'assets/home-counters.mjs';
const labels = {
  'Play Video':'Смотреть', '2 Minutes Watch':'Смотреть 2 минуты',
  'Tap to watch 2 minutes video':'Смотреть видео · 2 минуты', Close:'Закрыть',
  'AGENT MODE':'РЕЖИМ АГЕНТА', UNTITLED:'БЕЗ НАЗВАНИЯ', Tools:'Инструменты',
  'AI AGENT':'ИИ-АГЕНТ', 'AI CHAT':'ИИ-ЧАТ', 'Email Trigger':'Входящее письмо',
  If:'Если', 'Edit Fields':'Правка полей', Manual:'Вручную', 'AI Agent':'ИИ-агент',
  'Tools Agent':'Инструменты', Code:'Код', 'Edit Fields1':'Правка полей 1',
  'Send Email':'Отправка письма', Send:'Отправить', 'sendAndWait message':'Отправка и ожидание',
  '1 item':'1 объект', STACK:'СТЕК', AUTO:'АВТО', HOST:'ХОСТ', You:'Вы',
  'Ask Daemon AI anything…':'Спросите Aigentika о чём угодно…',
  'Core Systems':'Основные системы', CACHE:'КЭШ', UPTIME:'В СЕТИ',
  'Your score':'Ваша оценка', 'AI STRATEGY':'СТРАТЕГИЯ ИИ', Task:'Задача', 'Jan 2026':'Янв 2026',
  'What do you want to know?':'Что вы хотите узнать?',
  'What meetings do I have this week?':'Какие у меня встречи на этой неделе?',
  'Thinking…':'Думаю…', 'Ask your AI anything…':'Задайте вопрос ИИ…',
  DISCOVERY:'ИССЛЕДОВАНИЕ', ANALYSIS:'АНАЛИЗ', TRAINING:'ОБУЧЕНИЕ', DEPLOY:'ЗАПУСК',
  'Identify latent patterns in unstructured data. Our discovery engine crawls through your silos to map internal knowledge graphs.':'Находим скрытые закономерности в неструктурированных данных и строим внутренние графы знаний.',
  'Evaluate agent performance with surgical precision. Get real-time scoring on accuracy, safety, and contextual relevance.':'Оцениваем точность, безопасность и уместность ответов агентов в реальном времени.',
  "Refine your models with human-in-the-loop feedback. Fine-tune weights and logic gates to match your brand's unique voice.":'Улучшаем модели с участием экспертов и настраиваем веса и логику под стиль вашего бренда.',
  'Push your agents to production with a single click. Our secure edge infrastructure ensures sub-50ms latency globally.':'Запускаем агентов одним действием. Распределённая инфраструктура обеспечивает задержку менее 50 мс по всему миру.',
  'Locate missing documentation and sync silos.':'Находим пробелы в документации и объединяем данные.',
  'Quantify every interaction for total quality.':'Измеряем качество каждого взаимодействия.',
  'Deploy to any cloud provider or on-premise.':'Развёртывание в облаке или внутри компании.',
  'Optimize weights for specific industry needs.':'Настраиваем модель под задачи отрасли.',
  'Knowledge Map':'Карта знаний', 'Score Metrics':'Метрики качества',
  'Go Live Now':'Запустить', 'Model Tuning':'Настройка модели'
};

function generate() {
  const file = readFileSync(source,'utf8');
  const end = file.indexOf(',Qu,$u,ed,td,nd,rd,id,ad=');
  if(end < file.indexOf('Xu.displayName=') || end < 0) throw Error('Unknown motion export');
  let code = file.slice(0,end)
    .replace(/import Qt,\{[^;]+;/,'')
    .replace('Ct as ne,','Ct as useVariants,')
    .replace('./shared-lib.CShAO8IN.mjs','./home-icons.mjs')
    .replace('./AnimatedNumberCounter_Prod.BRdzeNO6.mjs','./home-counters.mjs')
    .replace('./NEvAI2UPZ.D7AFf-bu.mjs','./home-faq.mjs')
    .replace('./gHFQQ5wP9.2HJrA5QC.mjs','./home-button.mjs')
    .replace('./dctoRyc_W.6q0l8CoP.mjs','./home-project.mjs')
    .replace('./PKZPBhuHM.UUTXMcsO.mjs','./home-article.mjs')
    .replace('./ImagePixels.D7Il7zmJ.mjs','./home-reviews.mjs')
    .replace('playing:!0,posterEnabled:!0','playing:!reduced.matches,posterEnabled:!0')
    .replace('allow:`presentation; fullscreen;', 'allow:`fullscreen;')
    .replace('`Youtube Video`','`Видеопрезентация`')
    .replace(/https:\/\/framerusercontent\.com\/assets\/(?:bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm|MLWPbW1dUQawJLhhun3dBwpgJak.mp4)/g,'/assets/bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm')
    .replaceAll('D(_.path)','animatedPath(D(_.path))')
    .replace('animated:Ct.animated','animated:!reduced.matches&&Ct.animated')
    .replace('let x=()=>{let e=performance.now(),n=r=>','let x=()=>{if(reduced.matches)return v(t);let e=performance.now(),n=r=>')
    .replace('u=requestAnimationFrame(h)','!reduced.matches&&(u=requestAnimationFrame(h))')
    .replace('return h(),()=>cancelAnimationFrame(u)','return h(),e.addEventListener("mousemove",staticDraw),e.addEventListener("mouseleave",staticDraw),()=>{cancelAnimationFrame(u);e.removeEventListener("mousemove",staticDraw);e.removeEventListener("mouseleave",staticDraw)};function staticDraw(){if(reduced.matches){cancelAnimationFrame(u);u=requestAnimationFrame(h)}}')
    .replace(/https:\/\/framerusercontent\.com\/images\/([\w.-]+)(?:\?[^\s`"]*)?/g,(_,name)=>{
      if(!existsSync(new URL(name,assets))) throw Error('Missing motion asset '+name);
      return '/assets/'+name;
    })
    .replace(/url:`https:\/\/(?:fonts\.gstatic\.com|framerusercontent\.com\/assets)\/[^`]+`/g,'url:undefined');
  for(const [en,ru] of Object.entries(labels)) code=code.replaceAll('`'+en+'`','`'+ru+'`');
  code=code.replaceAll('6mcf62RlDfRfU61Yg5vb2pefpi4.png','armory-grid.avif');
  return code+';\n'+readFileSync(new URL('./motion-renderer.mjs',import.meta.url),'utf8');
}

function icons(){
  return readFileSync(new URL('shared-lib.CShAO8IN.mjs',assets),'utf8')
    .replace(/action:`https:\/\/api\.framer\.com\/forms\/[^`]+`/g,'action:undefined')
    .replace('h(C.button,{...y,...T,className:A(P,`framer-1r8ji48`','h(C.div,{...y,...T,className:A(P,`framer-1r8ji48`')
    .replace('https://framer.com/m/phosphor-icons/','/assets/')
    .replace('.js@0.0.57','.js');
}
function numbers(){
  return readFileSync(new URL('AnimatedNumberCounter_Prod.BRdzeNO6.mjs',assets),'utf8')
    .replace('P=(e,t)=>{y||','P=(e,t)=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches){D(t);k(t);return}y||');
}
function button(){
  // The host Link handles routing, keyboard focus and the accessible name.
  return readFileSync(new URL('gHFQQ5wP9.2HJrA5QC.mjs',assets),'utf8')
    .replace('./shared-lib.CShAO8IN.mjs','./home-icons.mjs')
    .replace('o(f.a,','o(f.div,');
}
function questions(){
  const file=readFileSync(new URL('NEvAI2UPZ.D7AFf-bu.mjs',assets),'utf8');
  const end=file.indexOf('function Gt(e,...t)');
  if(end<0)throw Error('Missing FAQ factory');
  const entries=[...faq.Протоколы,...faq.Безопасность,...homeOverview,...faq.Лицензирование];
  let index=0;
  const code=file.slice(0,end)
    .replace('./shared-lib.CShAO8IN.mjs','./home-icons.mjs')
    .replace(/T8rQFvSBR:`[^`]*`(,variant:[^,]+,)W88zB8mIG:`[^`]*`/g,(_,middle)=>{
      const [question,answer]=entries[index++];
      return 'T8rQFvSBR:'+JSON.stringify(answer)+middle+'W88zB8mIG:'+JSON.stringify(question);
    })
    .replace(/m9SsDVX2H:`(Overview|Security|Protocols|Licensing)`/g,(_,label)=>
      'm9SsDVX2H:'+JSON.stringify({Overview:'Обзор',Security:'Защита',Protocols:'Протоколы',Licensing:'Лицензии'}[label]));
  if(index!==entries.length)throw Error('Incomplete FAQ translation: '+index);
  return code+'export{Wt as n,$ as t};';
}
function reviews(){
  const copy={
    'Rating':'Рейтинг', 'Comment':'Отзыв', 'Testimonials':'Отзывы',
    'Trusted by the pioneers':'Нам доверяют первопроходцы',
    'From high-growth startups to enterprise research labs, Armory is the chosen infrastructure for teams building the next era of AI.':'От стартапов до корпоративных лабораторий — нас выбирают команды, создающие новое поколение ИИ.',
    'Infrastructure that finally scales':'Масштабируемая инфраструктура',
    'The reliability of Armory is unmatched. We’ve migrated our entire neural pipeline to their edge nodes with zero downtime for our users.':'Aigentika впечатляет надёжностью. Мы перенесли весь нейронный конвейер на их периферийные узлы без минуты простоя для пользователей.',
    'Saved us months of R&D':'Сэкономили месяцы разработки',
    'Instead of building our own agent logic from scratch, we used Armory. We went from a prototype to a global production launch in weeks.':'С Aigentika нам не пришлось создавать логику агентов с нуля. От прототипа до глобального запуска прошло всего несколько недель.',
    'Precision in every inference':'Точность каждого вывода',
    'The observability tools allow us to monitor agent accuracy in real-time. It has become a vital part of our model evaluation workflow.':'Инструменты мониторинга показывают точность агентов в реальном времени. Теперь это важная часть оценки моделей.',
    'Enterprise-grade by default':'Корпоративный уровень',
    'The node-based builder is a game changer for our team. Even our non-technical stakeholders can now help map out complex agent behaviors.':'Узловой редактор изменил нашу работу. Теперь даже коллеги без технического опыта участвуют в проектировании поведения агентов.'
  };
  let code=readFileSync(new URL('ImagePixels.D7Il7zmJ.mjs',assets),'utf8')
    .replace('./shared-lib.CShAO8IN.mjs','./home-icons.mjs')
    .replace('animated:!0','animated:!matchMedia("(prefers-reduced-motion: reduce)").matches')
    .replaceAll(/https:\/\/framerusercontent\.com\/images\/([\w.-]+)/g,'/assets/$1');
  for(const [en,ru] of Object.entries(copy)){
    const literal='`'+en+'`';
    if(!code.includes(literal))throw Error('Missing testimonial text '+en);
    code=code.replaceAll(literal,JSON.stringify(ru));
  }
  return code;
}
export function homeMotion(){
  const card=file=>()=>readFileSync(new URL(file,assets),'utf8')
    .replace('./shared-lib.CShAO8IN.mjs','./home-icons.mjs')
    .replaceAll(' mins read',' мин чтения');
  const modules = new Map([[filename,generate],[shared,icons],[counters,numbers],
    ['assets/home-reviews.mjs',reviews],
    ['assets/home-project.mjs',card('dctoRyc_W.6q0l8CoP.mjs')],
    ['assets/home-article.mjs',card('PKZPBhuHM.UUTXMcsO.mjs')],
    ['assets/home-faq.mjs',questions],['assets/home-button.mjs',button]]);
  const localize=create=>create().replaceAll(
    'https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png?width=256&height=256',
    '/assets/armory-grid.avif');
  return {
    name:'home-motion',
    configureServer(server){
      for(const [file,create] of modules) server.middlewares.use('/'+file,(_req,res)=>{
        res.setHeader('Content-Type','text/javascript');
        res.end(localize(create));
      });
    },
    generateBundle(){
      for(const [fileName,create] of modules) this.emitFile({type:'asset',fileName,source:localize(create)});
    }
  };
}

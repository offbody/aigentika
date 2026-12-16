import fs from 'node:fs';

const css=fs.readFileSync(new URL('../src/fidelity.css',import.meta.url),'utf8');
const jsx=fs.readFileSync(new URL('../src/main.jsx',import.meta.url),'utf8');

const contracts={
  projectHero:[
    'padding:200px 40px 100px',
    'gap:26px',
    'width:169px',
    'max-width:700px',
    'font-size:67px',
    'letter-spacing:-.03em',
    'max-width:50%',
  ],
  projectMetrics:[
    'height:320px',
    'padding:40px 20px 40px 40px',
    'width:48px',
    'font:400 32px/1 var(--mono)',
    'height:270px',
  ],
  projectNarrative:[
    '.project-detail-main{width:75%',
    '.project-facts{position:sticky;top:0;width:25%',
    'padding:100px 40px 80px',
    'aspect-ratio:1.153846/1',
    'aspect-ratio:2.307692/1',
    'grid-template-columns:repeat(2,minmax(50px,1fr))',
  ],
  article:[
    '.article-detail-hero{height:560px',
    'linear-gradient(225deg,rgba(6,6,6,0) 0%,#0d0d0d 78.6687%)',
    '.article-detail-body{width:75%',
    '.article-lead{position:relative;padding:100px 40px 40px',
    '.article-lead h4{position:relative;z-index:1;width:100%',
    'font-size:34px',
    '.article-rich>*{position:relative;z-index:1;width:90%',
    '.article-rich h2,.article-rich h3{font-size:44px',
  ],
};

const markupContracts=[
  "'--project-hero-image':`url(${p.preview})`",
  '<img src={p.logo} alt=""/><h1>{p.name}</h1>',
  "metricIcons=['coins','threads','chart','handshake']",
  '<section className="project-detail-body">',
  '<aside className="project-facts">',
  "'--article-hero-image':`url(${a.image})`",
  '<Label>Статья</Label>',
  '<section className="article-detail-layout">',
  '<div className="article-rich">{richNode(a.content)}</div>',
];

let checked=0;
for(const [name,tokens] of Object.entries(contracts)){
  for(const token of tokens){
    if(!css.includes(token))throw new Error(`${name}: missing CSS contract: ${token}`);
    checked++;
  }
}
for(const token of markupContracts){
  if(!jsx.includes(token))throw new Error(`markup: missing contract: ${token}`);
  checked++;
}

console.log(`Verified ${checked} source-derived fidelity contracts`);
console.log('Breakpoints: desktop >=1200, tablet 810-1199.98, phone <=809.98');

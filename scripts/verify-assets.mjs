import fs from 'node:fs';
import path from 'node:path';
import cms from '../src/cms-content.json' with {type:'json'};
import {heroLogos} from '../src/hero-logos.js';

const references=new Set([
  ...heroLogos.map(({file})=>'/assets/companies/'+file),
  '/assets/hero.mp4',
  '/assets/hero-poster.webp',
  '/assets/bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm',
  '/assets/xe0nnuNjChbThpMstFBYHkvU.webm',
  '/assets/mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm',
  '/assets/CnMzVKZxLPB68RITfNGUfLe65m4.woff2',
  '/assets/bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2',
  '/assets/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2',
  '/assets/InterDisplay-Latin-700.woff2',
  '/assets/InterTight-Cyrillic.woff2',
  '/assets/InterTight-Latin.woff2',
  '/assets/GeistMono-Latin.woff2',
  '/assets/GasoekOne-Regular.ttf'
]);

for(const project of cms.projects){
  references.add(project.logo);
  references.add(project.preview);
  project.images.forEach(image=>references.add(image));
}
for(const article of cms.articles)references.add(article.image);

const missing=[];
const empty=[];
for(const reference of references){
  const file=path.join(process.cwd(),'public',reference);
  if(!fs.existsSync(file)){missing.push(reference);continue}
  if(fs.statSync(file).size===0)empty.push(reference);
}
if(missing.length||empty.length)throw Error(JSON.stringify({missing,empty},null,2));

for(const file of ['src/main.jsx','src/data.js','src/style.css','src/pages.css','src/fidelity.css']){
  const source=fs.readFileSync(file,'utf8');
  if(/https:\/\/framerusercontent\.com\/(?:images|assets)\//.test(source)){
    throw Error(`Remote Framer media reference remains in ${file}`);
  }
  if(/https:\/\/fonts\.(?:googleapis|gstatic)\.com\//.test(source)){
    throw Error(`Remote Google font reference remains in ${file}`);
  }
}

console.log(`CMS records: ${cms.projects.length} projects, ${cms.articles.length} articles`);
console.log(`Verified local references: ${references.size}`);

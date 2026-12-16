import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import {renderToString} from 'react-dom/server';
import React from 'react';

const route=process.argv[2]||'/';
const output=process.argv[3]||'/tmp/armory-static.html';
const width=Number(process.argv[4]||1440);
const height=Number(process.argv[5]||900);
const root=process.cwd();
const assetBase=`file://${path.join(root,'public')}`;
const styles=['src/style.css','src/pages.css','src/fidelity.css']
  .map(file=>fs.readFileSync(path.join(root,file),'utf8'))
  .join('\n')
  .replaceAll('/assets/',`${assetBase}/assets/`);

const server=await createServer({configLoader:'native',server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
try{
  globalThis.location={pathname:route};
  const {App}=await server.ssrLoadModule('/src/main.jsx');
  const markup=renderToString(React.createElement(App)).replaceAll('/assets/',`${assetBase}/assets/`);
  const html=`<!doctype html><html><head><meta charset="UTF-8"><style>@page{size:${width}px ${height}px;margin:0}html,body{width:${width}px;margin:0}${styles}</style></head><body><div id="root">${markup}</div></body></html>`;
  fs.writeFileSync(output,html);
  console.log(`${route} -> ${output} (${width}x${height}, ${html.length} bytes)`);
}finally{
  await server.close();
}

import {createServer} from 'vite';
import {renderToString} from 'react-dom/server';
import React from 'react';

const server=await createServer({configLoader:'native',server:{middlewareMode:true,hmr:false,ws:false},appType:'custom'});
try{
  const {App}=await server.ssrLoadModule('/src/main.jsx');
  const paths=[
    '/','/about','/pricing','/project','/articles','/contact',
    '/policies/terms-conditions','/policies/privacy-policy',
    '/project/cigna-smart-health-systems',
    '/project/aetna-health-data-ecosystem',
    '/project/anthem-neural-care-network',
    '/project/cvs-smart-supply-chain-hub',
    '/project/united-ai-security-protocol',
    '/articles/what-it-takes-to-turn-ai-into-a-business-asset',
    '/articles/why-your-ai-outputs-feel-inconsistent',
    '/articles/from-prompting-to-systems-the-real-shift-in-ai',
    '/articles/why-most-ai-automations-fail-after-launch',
    '/articles/your-ai-isn’t-broken.-your-data-is.'
  ];
  for(const path of paths){
    globalThis.location={pathname:path};
    const html=renderToString(React.createElement(App));
    if(!html.includes('<h1')||!html.includes('<footer'))throw Error(`Incomplete markup: ${path}`);
    console.log(`${path}: ${html.length} bytes`);
  }
}finally{await server.close()}

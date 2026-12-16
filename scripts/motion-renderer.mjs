// Appended to the pinned component factories by home-motion.mjs.
import {n as initClient,r as createRoot} from './react.ChbYa_hz.mjs';
import {_ as animate} from './motion.Dzupyw4Y.mjs';
import {g as initSubscribe,h as subscribeButton} from './home-icons.mjs';
export {animate};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function ne(variant, actions) {
  useVariants(variant, reduced.matches ? {} : actions);
}
function animatedPath(Path) {
  return d((props,ref)=>{
    if(!reduced.matches) return u(Path,{...props,ref});
    const plain=Object.fromEntries(Object.entries(props).filter(([key])=>
      !key.startsWith('strokeEffect') && key!=='pathLengthTransition'));
    return u('path',{...plain,ref});
  });
}
f(); N(); b(); p(); initClient();
An(); Xr(); bi(); wa(); Xa(); Do(); cs(); ws(); Fl(); Zu();
Ls(); Bo(); Qi(); Wl();
At(); Mt(); Ot(); Pt(); bt(); initSubscribe();
const scenes = {
  subscribe:subscribeButton,
  project:kt, article:Ft, reviews:St,
  button:jt, faq:Nt,
  number:Is, integration:zo, video:Zi, cursor:Ul,
  secure:Eo, agent:Ya, cloud:Ca, data:kn, board:Yr,
  system:ss, sla:yi, token:Cs, growth:Xu, features:Pl
};
export function mount(node, name) {
  const root = createRoot(node);
  return {
    render(props={}) {
      const style = {width:'100%'};
      if(!['growth','faq','reviews'].includes(name)) style.height='100%';
      root.render(u(scenes[name],{style,...props}));
    },
    destroy(){root.unmount()}
  };
}

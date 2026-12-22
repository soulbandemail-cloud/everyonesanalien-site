import {useId} from 'react';
import {project,type DomeConfig,type Viewport} from '@/lib/ship/domeGeometry';
import {platformY,ROOM} from '@/lib/ship/roomGeometry';
import {PlantInteraction} from './PlantInteraction';

const tiers=[[0,-34,47],[-1,-70,39],[1,-102,31],[0,-131,22]];
const strands=[[-145,14,4],[-116,24,6],[-84,32,8],[-50,40,10]];
const star='M0 -210L5 -198L18 -197L8 -188L11 -175L0 -182L-11 -175L-8 -188L-18 -197L-5 -198Z';

export function ChristmasTree({config,view,active,lit,toggle}:{config:DomeConfig;view:Viewport;active:boolean;lit:boolean;toggle:()=>void}){
 const id=useId();
 const p=project({x:config.centre.x+4.1,y:platformY,z:config.centre.z+7.65},config,view);
 return <svg width={view.width} height={view.height} style={{position:'absolute',inset:0,zIndex:7,pointerEvents:'none'}} aria-label="Christmas tree">
  <defs>
   <linearGradient id={id+'pine'} x2=".9" y2=".45"><stop stopColor="#729a70"/><stop offset=".48" stopColor="#39725a"/><stop offset="1" stopColor="#183e39"/></linearGradient>
   <linearGradient id={id+'gold'} x2=".8" y2="1"><stop stopColor="#fff3ac"/><stop offset=".55" stopColor="#ffc34e"/><stop offset="1" stopColor="#ad6223"/></linearGradient>
   <radialGradient id={id+'glow'}><stop stopColor="#fff4b1"/><stop offset=".32" stopColor="#ffcb66" stopOpacity=".57"/><stop offset="1" stopColor="#ffab40" stopOpacity="0"/></radialGradient>
  </defs>
  <g transform={`translate(${p.x} ${p.y}) scale(${p.scale*ROOM.alienHeight/210})`}>
   <ellipse cy="-1" rx="37" ry="7" fill="#091620" opacity=".32"/>
   <PlantInteraction label="Toggle Christmas tree lights" tooltip={lit?'Turn Off':'Turn On'} selected={lit} onClick={active?toggle:undefined} resetHoverOnClick>
    <path d="M-17 -24H17L13 -2Q0 2 -13 -2Z" fill="#944637" stroke="#502f28" strokeWidth="2"/>
    <path d="M-16 -17H16M-14 -5H14" stroke="#dbac65" strokeWidth="3"/>
    <path d="M-5 -22V-52H5V-22Z" fill="#60422b"/>
    {tiers.map(([x,y,w])=><g key={y} transform={`translate(${x} ${y}) scale(${w/47} 1)`}>
     <path d="M0 -58Q-17 -24 -47 0Q-39 4 -30 2L-34 7Q-23 8 -14 5L-16 10Q0 13 16 8L14 5Q25 9 35 6L30 2Q41 4 47 0Q20 -22 0 -58Z" fill={`url(#${id}pine)`} stroke="#173d34" strokeWidth="2"/>
     <path d="M-43 -1Q-18 -17 0 -53Q-10 -20 -24 -10L-17 -11Q-29 -2 -43 -1" fill="#aed18c" opacity=".29"/>
    </g>)}
    {strands.map(([y,w,count],row)=><g key={y}>
     <path d={`M${-w} ${y}Q0 ${y+17} ${w} ${y}`} stroke="#a78c50" strokeWidth="1.6" fill="none"/>
     {Array.from({length:count},(_,i)=>{
      const t=i/(count-1);
      return <g key={i} transform={`translate(${w*(2*t-1)} ${y+34*t*(1-t)})`}>
       {lit&&<circle r="10" fill={`url(#${id}glow)`}/>}
       <circle r="2.8" fill={lit?'#fff5bc':'#9b8656'}/>
       {i%3===row%3&&<g><circle cy="9" r="4" fill="#b33736" stroke="#71272a"/><circle cx="-1" cy="8" r="1.2" fill="#ffba92"/></g>}
      </g>;
     })}
    </g>)}
    <path d={star} fill={`url(#${id}gold)`} stroke="#a6722e" strokeWidth="1.6"/>
    <path d="M0 -208V-192L-16 -196L-5 -197ZM0 -192L9 -177L0 -183Z" fill="#fff1a1"/>
   </PlantInteraction>
  </g>
 </svg>;
}

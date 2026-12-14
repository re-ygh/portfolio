"use client";

import { useEffect } from "react";

type City = { lat: number; lon: number; size: number; glow: number; phase: number };

function makeCities(): City[] {
 let seed = 47121;
 const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
 const normal = () => (random() + random() + random() + random() - 2) * 1.7;
 // Abstract population clusters, not a geographic map.
 const centers = [[40,-85,65,9,16],[34,-116,35,6,8],[48,13,90,7,15],[25,77,64,9,11],[34,114,82,8,13],[36,139,35,5,6],[-8,112,38,5,16],[-24,-48,48,9,12],[-32,151,25,6,8],[29,31,24,8,8],[7,7,32,9,11],[34,45,25,7,12],[-27,25,20,8,9],[54,38,27,5,10]];
 const result: City[] = [];
 for (const [lat,lon,count,spreadY,spreadX] of centers) {
  for(let i=0;i<count;i++){
   const size = random();
   result.push({lat:Math.max(-78,Math.min(78,lat+normal()*spreadY))*Math.PI/180,lon:(lon+normal()*spreadX)*Math.PI/180,size:.32+Math.pow(size,3)*1.05,glow:.35+random()*.65,phase:random()*Math.PI*2});
  }
 }
 return result;
}

function cityLights(canvas: HTMLCanvasElement) {
 const ctx=canvas.getContext("2d");
 if(!ctx)return ()=>{};
 const cities=makeCities();
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 let width=0,height=0,frame=0,visible=false,phase=.95,last=0,elapsed=0;
 const resize=()=>{
  const dpr=Math.min(window.devicePixelRatio||1,2);
  if(width===canvas.clientWidth && height===canvas.clientHeight && canvas.width===Math.round(width*dpr))return;
  width=canvas.clientWidth;height=canvas.clientHeight;
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(reduced.matches && visible && !document.hidden)draw();
 };
 function draw(){
  if(!ctx||!width||!height)return;
  ctx.clearRect(0,0,width,height);
  const radius=Math.min(width,height)*.485;
  const tilt=.14, ct=Math.cos(tilt),st=Math.sin(tilt);
  for(const city of cities){
   const lng=city.lon+phase;
   const x=Math.cos(city.lat)*Math.sin(lng);
   const y=Math.sin(city.lat)*ct-Math.cos(city.lat)*Math.cos(lng)*st;
   const z=Math.sin(city.lat)*st+Math.cos(city.lat)*Math.cos(lng)*ct;
   if(z<=.04)continue;
   const px=width/2+x*radius,py=height/2-y*radius;
   const fade=Math.min(1,(z-.04)*4.3);
   const twinkle=.85+.15*Math.sin(elapsed*.0012+city.phase);
   // Warm edge and luminous core retain contrast on the bright copper face as well.
   const a=fade*city.glow*twinkle;
   const copperFace=1-Math.min(1,Math.max(0,(px/width-.18)*1.55+(py/height-.12)*.8));
   const size=city.size*Math.sqrt(Math.max(.18,z))*(width/218);
   ctx.globalAlpha=a*(.44+copperFace*.28);
   ctx.fillStyle="#71361e";
   ctx.beginPath();ctx.arc(px,py,size+ .75,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=a*.32;
   ctx.fillStyle="#ff9b44";
   ctx.beginPath();ctx.arc(px,py,size*2.4,0,Math.PI*2);ctx.fill();
   ctx.globalAlpha=Math.min(1,a*1.48);
   ctx.fillStyle=city.size>.95?"#fff8db":"#ffe0a0";
   ctx.beginPath();ctx.arc(px,py,Math.max(.34,size),0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
 }
 const tick=(now:number)=>{
  frame=0;
  if(!visible||document.hidden||reduced.matches){last=0;return}
  const dt=last?Math.min(50,now-last):0;last=now;
  phase+=dt*Math.PI*2/20000;elapsed+=dt;draw();
  frame=requestAnimationFrame(tick);
 };
 const sync=()=>{
  if(frame)cancelAnimationFrame(frame);frame=0;last=0;
  if(visible&&!document.hidden&&reduced.matches)draw();
  if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);
 };
 const ro=new ResizeObserver(resize);ro.observe(canvas);
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});io.observe(canvas);
 reduced.addEventListener("change",sync);
 document.addEventListener("visibilitychange",sync);
 resize();
 return()=>{if(frame)cancelAnimationFrame(frame);ro.disconnect();io.disconnect();reduced.removeEventListener("change",sync);document.removeEventListener("visibilitychange",sync)};
}

function draggableChips(root: HTMLElement) {
 type Flight = {
  source: HTMLElement;
  ghost: HTMLElement;
  pointer: number;
  touchId?: number;
  capture: HTMLElement | null;
  dx: number;
  dy: number;
  x: number;
  y: number;
  returning: boolean;
  frame: number;
 };
 type PendingTouch = {
  source: HTMLElement;
  id: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  timer: number;
 };
 const flightsBySource = new Map<HTMLElement, Flight>();
 const flightsByGhost = new Map<HTMLElement, Flight>();
 const pointerFlights = new Map<number, Flight>();
 const touchFlights = new Map<number, Flight>();
 const pendingTouches = new Map<number, PendingTouch>();
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
 const HOLD_TO_DRAG_MS=320;
 const SCROLL_CANCEL_PX=10;

 function place(f:Flight,x:number,y:number){
  f.x=x;f.y=y;
  f.ghost.style.transform="translate3d("+x+"px,"+y+"px,0)";
 }
 function clearPending(id?:number){
  const entries=id===undefined?Array.from(pendingTouches.entries()):[[id,pendingTouches.get(id)] as [number,PendingTouch|undefined]];
  for(const [touchId,candidate] of entries){
   if(!candidate)continue;
   window.clearTimeout(candidate.timer);
   pendingTouches.delete(touchId);
   if(!Array.from(pendingTouches.values()).some(item=>item.source===candidate.source)){
    candidate.source.classList.remove("chip-pressing");
   }
  }
 }
 function clear(f:Flight){
  if(f.frame)cancelAnimationFrame(f.frame);
  f.frame=0;
  if(f.pointer>=0){
   if(pointerFlights.get(f.pointer)===f)pointerFlights.delete(f.pointer);
   const pointer=f.pointer,capture=f.capture;
   f.pointer=-1;f.capture=null;
   if(capture?.hasPointerCapture(pointer)){
    try{capture.releasePointerCapture(pointer)}catch{/* The pointer may already be released. */}
   }
  }
  if(f.touchId!==undefined){
   if(touchFlights.get(f.touchId)===f)touchFlights.delete(f.touchId);
   f.touchId=undefined;
  }
  if(flightsBySource.get(f.source)===f)flightsBySource.delete(f.source);
  if(flightsByGhost.get(f.ghost)===f)flightsByGhost.delete(f.ghost);
  f.ghost.removeEventListener("touchmove",touchMove);
  f.ghost.remove();
  f.source.classList.remove("chip-in-flight","chip-pressing");
 }
 function resumeFlight(f:Flight,x:number,y:number,pointer:number,touchId?:number,captureTarget?:HTMLElement){
  if(f.frame)cancelAnimationFrame(f.frame);
  f.frame=0;
  const box=f.ghost.getBoundingClientRect();
  f.returning=false;
  f.dx=x-box.left;f.dy=y-box.top;
  f.pointer=pointer;f.touchId=touchId;
  f.capture=pointer>=0?(captureTarget??f.source):null;
  f.ghost.style.cursor="grabbing";
  f.source.classList.add("chip-in-flight");
  f.source.classList.remove("chip-pressing");
  if(pointer>=0){
   pointerFlights.set(pointer,f);
   try{f.capture?.setPointerCapture(pointer)}catch{/* Window-level handlers still track the drag. */}
  }
  if(touchId!==undefined)touchFlights.set(touchId,f);
 }
 function createFlight(source:HTMLElement,x:number,y:number,pointer:number,touchId?:number,captureTarget?:HTMLElement){
  const existing=flightsBySource.get(source);
  if(existing){
   if(existing.returning)resumeFlight(existing,x,y,pointer,touchId,captureTarget);
   return;
  }
  const box=source.getBoundingClientRect();
  const ghost=source.cloneNode(true) as HTMLElement;
  ghost.className="floating-chip glass hero-drag-ghost";
  ghost.setAttribute("aria-hidden","true");
  const computed=getComputedStyle(source);
  for(const prop of ["background","border","border-radius","box-shadow","backdrop-filter","-webkit-backdrop-filter","color","font-family","font-size","padding","gap","align-items","direction","text-align","--glass","--glass-border","--gold"]){
   ghost.style.setProperty(prop,computed.getPropertyValue(prop));
  }
  const originals=source.querySelectorAll<HTMLElement|SVGElement>("*");
  ghost.querySelectorAll<HTMLElement|SVGElement>("*").forEach((node,i)=>{
   const original=originals[i];
   if(!original)return;
   const style=getComputedStyle(original);
   for(const prop of ["color","font-family","font-size","font-weight","line-height","letter-spacing"])node.style.setProperty(prop,style.getPropertyValue(prop));
  });
  ghost.style.width=box.width+"px";
  ghost.style.height=box.height+"px";
  ghost.style.cursor="grab";
  ghost.style.touchAction="pan-y";
  ghost.addEventListener("touchmove",touchMove,{passive:false});
  document.body.appendChild(ghost);
  const next:Flight={
   source,ghost,pointer:-1,touchId:undefined,capture:null,
   dx:x-box.left,dy:y-box.top,x:box.left,y:box.top,returning:false,frame:0
  };
  flightsBySource.set(source,next);
  flightsByGhost.set(ghost,next);
  place(next,box.left,box.top);
  source.classList.add("chip-in-flight");
  source.classList.remove("chip-pressing");
  source.style.setProperty("--mag-x","0px");
  source.style.setProperty("--mag-y","0px");
  source.classList.remove("magnetic-active");
  resumeFlight(next,x,y,pointer,touchId,captureTarget);
 }
 function down(e:PointerEvent){
  if(e.pointerType==="touch"||e.button!==0||!e.isPrimary||pointerFlights.has(e.pointerId))return;
  const target=e.target;
  if(!(target instanceof Element))return;
  const ghost=target.closest<HTMLElement>(".hero-drag-ghost");
  if(ghost){
   const f=flightsByGhost.get(ghost);
   if(!f||!f.returning)return;
   e.preventDefault();
   resumeFlight(f,e.clientX,e.clientY,e.pointerId,undefined,ghost);
   return;
  }
  const source=target.closest<HTMLElement>(".hero-art .floating-chip");
  if(!source||!root.contains(source))return;
  const existing=flightsBySource.get(source);
  if(existing){
   if(!existing.returning)return;
   e.preventDefault();
   resumeFlight(existing,e.clientX,e.clientY,e.pointerId,undefined,source);
   return;
  }
  e.preventDefault();
  createFlight(source,e.clientX,e.clientY,e.pointerId,undefined,source);
 }
 function move(e:PointerEvent){
  const f=pointerFlights.get(e.pointerId);
  if(!f||f.returning)return;
  if(!(e.buttons&1)){returnHome(f);return}
  place(f,e.clientX-f.dx,e.clientY-f.dy);
 }
 function returnHome(f:Flight){
  if(f.returning)return;
  f.returning=true;
  f.ghost.style.cursor="grab";
  if(f.pointer>=0){
   const pointer=f.pointer,capture=f.capture;
   if(pointerFlights.get(pointer)===f)pointerFlights.delete(pointer);
   f.pointer=-1;f.capture=null;
   if(capture?.hasPointerCapture(pointer)){
    try{capture.releasePointerCapture(pointer)}catch{/* The pointer may already be released. */}
   }
  }
  if(f.touchId!==undefined){
   if(touchFlights.get(f.touchId)===f)touchFlights.delete(f.touchId);
   f.touchId=undefined;
  }
  if(reduced.matches){clear(f);return}
  const startX=f.x,startY=f.y,start=performance.now();
  const homeAtStart=f.source.getBoundingClientRect();
  const duration=Math.min(2900,Math.max(1450,1200+Math.hypot(homeAtStart.left-startX,homeAtStart.top-startY)*.65));
  const animate=(now:number)=>{
   if(flightsBySource.get(f.source)!==f||!f.returning)return;
   const t=Math.min(1,(now-start)/duration);
   const ease=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   // Re-evaluate the home position as the original card floats in its layout.
   const home=f.source.getBoundingClientRect();
   place(f,startX+(home.left-startX)*ease,startY+(home.top-startY)*ease);
   if(t>=1){clear(f);return}
   f.frame=requestAnimationFrame(animate);
  };
  f.frame=requestAnimationFrame(animate);
 }
 function up(e:PointerEvent){
  const f=pointerFlights.get(e.pointerId);
  if(f)returnHome(f);
 }
 function lostCapture(e:PointerEvent){
  const f=pointerFlights.get(e.pointerId);
  if(f)returnHome(f);
 }
 function key(e:KeyboardEvent){
  if(e.key!=="Escape")return;
  clearPending();
  for(const f of Array.from(flightsBySource.values()))returnHome(f);
 }
 function blur(){
  clearPending();
  for(const f of Array.from(flightsBySource.values()))returnHome(f);
 }

 // A touch that moves before the hold threshold remains an ordinary page scroll.
 function touchStart(e:TouchEvent){
  const target=e.target;
  if(!(target instanceof Element))return;
  const ghost=target.closest<HTMLElement>(".hero-drag-ghost");
  const existingGhost=ghost?flightsByGhost.get(ghost):undefined;
  const source=existingGhost?.source??target.closest<HTMLElement>(".hero-art .floating-chip");
  if(!source||(!existingGhost&&!root.contains(source)))return;
  const existing=flightsBySource.get(source);
  if(existing&&!existing.returning)return;
  if(Array.from(pendingTouches.values()).some(item=>item.source===source))return;
  for(const touch of Array.from(e.changedTouches)){
   if(pendingTouches.has(touch.identifier)||touchFlights.has(touch.identifier))continue;
   if(existing?.returning && existingGhost){
    resumeFlight(existing,touch.clientX,touch.clientY,-1,touch.identifier);
    return;
   }
   const candidate:PendingTouch={
    source,id:touch.identifier,startX:touch.clientX,startY:touch.clientY,
    x:touch.clientX,y:touch.clientY,timer:0
   };
   pendingTouches.set(touch.identifier,candidate);
   if(!existing)source.classList.add("chip-pressing");
   candidate.timer=window.setTimeout(()=>{
    if(pendingTouches.get(candidate.id)!==candidate)return;
    pendingTouches.delete(candidate.id);
    if(!Array.from(pendingTouches.values()).some(item=>item.source===source)){
     source.classList.remove("chip-pressing");
    }
    const current=flightsBySource.get(source);
    if(current?.returning){
     resumeFlight(current,candidate.x,candidate.y,-1,candidate.id);
    }else if(!current){
     createFlight(source,candidate.x,candidate.y,-1,candidate.id);
    }
   },HOLD_TO_DRAG_MS);
  }
 }
 function touchMove(e:TouchEvent){
  let dragging=false;
  for(const touch of Array.from(e.changedTouches)){
   const pendingTouch=pendingTouches.get(touch.identifier);
   if(pendingTouch){
    pendingTouch.x=touch.clientX;pendingTouch.y=touch.clientY;
    if(Math.hypot(touch.clientX-pendingTouch.startX,touch.clientY-pendingTouch.startY)>SCROLL_CANCEL_PX){
     clearPending(touch.identifier);
    }
   }
   const f=touchFlights.get(touch.identifier);
   if(!f||f.returning)continue;
   place(f,touch.clientX-f.dx,touch.clientY-f.dy);
   dragging=true;
  }
  if(dragging&&e.cancelable)e.preventDefault();
 }
 function touchEnd(e:TouchEvent){
  for(const touch of Array.from(e.changedTouches)){
   clearPending(touch.identifier);
   const f=touchFlights.get(touch.identifier);
   if(f)returnHome(f);
  }
 }
 function stopReturns(){
  if (!reduced.matches) return;
  for (const f of flightsBySource.values()) if (f.returning) clear(f);
 }

 reduced.addEventListener("change",stopReturns);
 document.addEventListener("pointerdown",down);
 window.addEventListener("pointermove",move,{passive:true});
 window.addEventListener("pointerup",up,true);
 window.addEventListener("pointercancel",up,true);
 document.addEventListener("lostpointercapture",lostCapture);
 document.addEventListener("touchstart",touchStart,{passive:true});
 // Keep the non-passive scroll guard local to draggable artwork.
 root.addEventListener("touchmove",touchMove,{passive:false});
 window.addEventListener("touchend",touchEnd,{passive:true});
 window.addEventListener("touchcancel",touchEnd,{passive:true});
 window.addEventListener("blur",blur);
 window.addEventListener("keydown",key);
 return()=>{
  clearPending();
  reduced.removeEventListener("change",stopReturns);
  document.removeEventListener("pointerdown",down);
  window.removeEventListener("pointermove",move);
  window.removeEventListener("pointerup",up,true);
  window.removeEventListener("pointercancel",up,true);
  document.removeEventListener("lostpointercapture",lostCapture);
  document.removeEventListener("touchstart",touchStart);
  root.removeEventListener("touchmove",touchMove);
  window.removeEventListener("touchend",touchEnd);
  window.removeEventListener("touchcancel",touchEnd);
  window.removeEventListener("blur",blur);
  window.removeEventListener("keydown",key);
  for(const f of Array.from(flightsBySource.values()))clear(f);
 };
}
export function useOrbitalHero(){
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>(".hero-art");
  const canvas=root?.querySelector<HTMLCanvasElement>(".planet-city-lights");
  if(!root||!canvas)return;
  const stopLights=cityLights(canvas),stopDrag=draggableChips(root);
  return()=>{stopLights();stopDrag()};
 },[]);
}

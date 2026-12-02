import type { Vessel } from '../domain/catalog';

export interface VesselGeometry {
  x:number;y:number;w:number;h:number;round:number;rimDepth:number;
  coffeeCup:boolean;opaque:boolean;asset:string;baseInset?:number;artBox?:{x:number;y:number;w:number;h:number};
}
export function vesselGeometry(vessel:Vessel):VesselGeometry {
  if(vessel==='mug')return {x:100,y:150,w:220,h:245,round:27,rimDepth:32,coffeeCup:true,opaque:false,baseInset:20,asset:'workbench/vessel-mug.webp',artBox:{x:.1,y:.192,w:.64,h:.646}};
  if(vessel==='ceramic')return {x:85,y:210,w:250,h:175,round:40,rimDepth:48,coffeeCup:true,opaque:true,asset:'workbench/vessel-ceramic.webp',artBox:{x:.16,y:.30,w:.64,h:.45}};
  if(vessel==='espresso')return {x:123,y:257,w:174,h:128,round:30,rimDepth:29,coffeeCup:true,opaque:true,asset:'workbench/vessel-espresso.webp',artBox:{x:.26,y:.316,w:.48,h:.404}};
  if(vessel==='coupe')return {x:90,y:175,w:260,h:90,round:40,rimDepth:23,coffeeCup:false,opaque:false,asset:'workbench/vessel-coupe.webp',artBox:{x:.159,y:.12,w:.682,h:.27}};
  return vessel==='tall'
    ?{x:137,y:60,w:166,h:380,round:16,rimDepth:12,coffeeCup:false,opaque:false,asset:'empty-highball.webp'}
    :{x:90,y:120,w:260,h:290,round:28,rimDepth:18,coffeeCup:false,opaque:false,asset:'empty-tumbler.webp'};
}
/** Reserve headroom at capacity, including foam, inside the actual vessel. */
export function vesselFill(occupied:number,capacity:number):number {
  return capacity>0?Math.max(0,Math.min(1,occupied/capacity))*.9:0;
}
export function vesselSurfaceY(c:VesselGeometry,occupied:number,capacity:number):number {
  return c.opaque?c.y+3:c.y+c.h*(1-vesselFill(occupied,capacity));
}

export function cupInteriorPath(c:VesselGeometry):string {
  const x=c.x+7,y=c.y+4,w=c.w-14,h=c.h-15,bottom=y+h,center=x+w/2,inset=c.baseInset??40;
  return `M ${x} ${y} C ${x+1} ${y+h*.5} ${x+7} ${bottom-15} ${x+inset} ${bottom-6} Q ${center} ${bottom+5} ${x+w-inset} ${bottom-6} C ${x+w-7} ${bottom-15} ${x+w-1} ${y+h*.5} ${x+w} ${y} Z`;
}

export function vesselArtworkRect(c:VesselGeometry):{x:number;y:number;w:number;h:number}{
  if(!c.artBox)return {x:0,y:0,w:440,h:500};
  const w=c.w/c.artBox.w,h=c.h/c.artBox.h;
  return {x:c.x-c.artBox.x*w,y:c.y-c.artBox.y*h,w,h};
}

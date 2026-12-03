import Matter from 'matter-js';
import type { VesselGeometry } from './vessel';
import { ICE_VOLUME } from '../domain/session';

export function iceSize(c:VesselGeometry,capacity:number):number {
  return Math.max(16,Math.min(48,Math.sqrt((c.w-16)*(c.h-24)*.67/Math.max(1,Math.floor(capacity/ICE_VOLUME)))));
}
export function createIceBody(c:VesselGeometry,capacity:number,index:number,batchIndex:number,seed:number){
  const size=iceSize(c,capacity),columns=Math.max(1,Math.floor((c.w-18)/(size*1.08)));
  const column=(index*7+seed)%columns;
  const x=c.x+9+(column+.5)*(c.w-18)/columns;
  const y=c.y-size*.8-Math.floor(batchIndex/columns)*size*1.15;
  const body=Matter.Bodies.rectangle(x,y,size,size,{chamfer:{radius:size*.1},restitution:.035,friction:.38,frictionStatic:.65,frictionAir:.002,density:.00092});
  Matter.Body.setAngle(body,((seed+index*13)%11-5)*.015);
  return {body,size};
}
export function iceWalls(c:VesselGeometry){
  const floor=c.y+c.h-12;
  return [Matter.Bodies.rectangle(c.x-3,c.y+c.h/2,16,c.h+500,{isStatic:true}),Matter.Bodies.rectangle(c.x+c.w+3,c.y+c.h/2,16,c.h+500,{isStatic:true}),Matter.Bodies.rectangle(c.x+c.w/2,floor+10,c.w,20,{isStatic:true})];
}
export function applyIceLiquidForces(body:Matter.Body,surface:number,hasLiquid:boolean,gravityScale:number,stirring=false,time=0,index=0){
  if(!hasLiquid)return;
  const height=body.bounds.max.y-body.bounds.min.y;
  const wet=Math.max(0,Math.min(1,(body.bounds.max.y-surface)/height));
  if(wet===0)return;
  // Matter force units: gravity is mass * gravity.scale. Ice density is ~0.92 of water.
  const buoyancy=body.mass*gravityScale*wet/.92;
  const drag=body.mass*.000004*wet;
  Matter.Body.applyForce(body,body.position,{x:-body.velocity.x*drag+(stirring?Math.sin(time*2+index)*body.mass*.000012*wet:0),y:-buoyancy-body.velocity.y*drag});
}

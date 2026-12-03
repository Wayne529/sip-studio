import { describe,it,expect } from 'vitest';
import Matter from 'matter-js';
import { createIceBody,iceWalls,applyIceLiquidForces } from './icePhysics';
import { vesselGeometry } from './vessel';

describe('ice dynamics',()=>{
  it('does not apply any buoyancy or water drag in a dry cup',()=>{
    const {body}=createIceBody(vesselGeometry('tall'),250,0,0,12);
    Matter.Body.setVelocity(body,{x:2,y:4});
    applyIceLiquidForces(body,-100,false,.001);
    expect(body.force).toEqual({x:0,y:0});
  });
  it('only applies buoyancy when immersed, capped at the displaced water weight',()=>{
    const {body}=createIceBody(vesselGeometry('tall'),250,0,0,12);
    applyIceLiquidForces(body,body.bounds.max.y+1,true,.001);expect(body.force.y).toBe(0);
    applyIceLiquidForces(body,body.bounds.min.y-1,true,.001);
    expect(body.force.y).toBeCloseTo(-body.mass*.001/.92);
  });
  it('lets a full batch fall and stack without suspension in an empty glass',()=>{
    const c=vesselGeometry('tall'),engine=Matter.Engine.create({gravity:{x:0,y:1,scale:.001},positionIterations:10,velocityIterations:8});
    const bodies=Array.from({length:31},(_,i)=>createIceBody(c,250,i,i,12).body);
    Matter.Composite.add(engine.world,[...iceWalls(c),...bodies]);
    for(let n=0;n<900;n++){for(const b of bodies)applyIceLiquidForces(b,c.y,false,.001);Matter.Engine.update(engine,1000/60);}
    expect(Math.abs(Math.max(...bodies.map(b=>b.bounds.max.y))-(c.y+c.h-12))).toBeLessThan(2);
    expect(bodies.every(b=>b.position.y>c.y-10)).toBe(true);
    expect(Math.max(...bodies.map(b=>b.speed))).toBeLessThan(.5);
  });
  it('floats at the liquid interface without launching above it',()=>{
    const c=vesselGeometry('tall'),engine=Matter.Engine.create({gravity:{x:0,y:1,scale:.001}});
    const {body}=createIceBody(c,250,0,0,12),surface=c.y+200;
    Matter.Composite.add(engine.world,[...iceWalls(c),body]);
    for(let n=0;n<1200;n++){applyIceLiquidForces(body,surface,true,.001);Matter.Engine.update(engine,1000/60);}
    expect(body.bounds.min.y).toBeLessThan(surface);
    expect(body.bounds.max.y).toBeGreaterThan(surface);
    expect(body.speed).toBeLessThan(.2);
  });
  it('spawns successive single additions near the rim rather than higher each time',()=>{
    const c=vesselGeometry('tall');expect(createIceBody(c,250,25,0,12).body.position.y).toBe(createIceBody(c,250,0,0,12).body.position.y);
  });
});

import { describe,it,expect } from 'vitest';
import { existsSync,statSync } from 'node:fs';
import { recipes,ingredientById } from '../src/domain/catalog';
import { advanceAutoMix,createAutoMix } from '../src/domain/autoMix';
import { assess } from '../src/domain/session';

describe('complete drink catalog',()=>{
  it('has a dedicated finished image for every recipe',()=>{
    for(const r of recipes){
      const path=`public/assets/drinks/${r.id}.webp`;
      expect(existsSync(path),r.id).toBe(true);
      expect(statSync(path).size,r.id).toBeGreaterThan(5000);
    }
  });
  it('includes every ingredient in its process and finishes all garnish steps',()=>{
    for(const r of recipes){
      for(const[id,amount]of Object.entries(r.composition)){
        expect(ingredientById[id],r.id).toBeDefined();
        expect(r.steps.filter(s=>s.kind==='add'&&s.ingredientId===id).reduce((n,s)=>n+(s.amount??0),0),r.id+':'+id).toBe(amount);
      }
      const result=advanceAutoMix(r,createAutoMix(r),120);
      expect(result.phase,r.id).toBe('complete');
      expect(assess(r,result.session).matched,r.id).toBe(true);
      for(const id of ['citrus','beans'])if(r.composition[id])expect(result.session.composition[id],r.id).toBe(r.composition[id]);
    }
  });
});

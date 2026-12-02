import { describe,it,expect } from 'vitest';
import { existsSync } from 'node:fs';
import { ingredients,recipes } from '../src/domain/catalog';
import { ingredientArtwork,techniqueArtwork } from '../src/domain/workbenchArtwork';
import { vesselGeometry,vesselArtworkRect } from '../src/render/vessel';

describe('workbench production assets',()=>{
  it('maps every selectable ingredient to an existing photograph',()=>{
    for(const i of ingredients){const path=ingredientArtwork(i.id);expect(path.endsWith('.webp'),i.id).toBe(true);expect(existsSync('public/'+path.slice(2)),i.id).toBe(true);}
  });
  it('uses photographic vessels for every recipe and aligns their calibrated openings',()=>{
    for(const r of recipes){const c=vesselGeometry(r.vessel);expect(c.asset.endsWith('.webp'),r.id).toBe(true);expect(existsSync('public/assets/'+c.asset),r.id).toBe(true);if(c.artBox){const art=vesselArtworkRect(c);expect(art.x+art.w*c.artBox.x).toBeCloseTo(c.x);expect(art.y+art.h*c.artBox.y).toBeCloseTo(c.y);expect(art.w*c.artBox.w).toBeCloseTo(c.w);expect(art.h*c.artBox.h).toBeCloseTo(c.h);}}
  });
  it('has photographic tools for every supported technique',()=>{
    for(const kind of ['stir','shake','foam','strain'])expect(existsSync('public/'+techniqueArtwork(kind).slice(2)),kind).toBe(true);
  });
});

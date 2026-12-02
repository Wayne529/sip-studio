const existing:Record<string,string>={milk:'ingredient-milk',oat:'ingredient-milk',coconut:'ingredient-milk',espresso:'ingredient-espresso',orange:'ingredient-juice',pineapple:'ingredient-juice',ice:'ice-cube',tequila:'ingredient-tequila',grenadine:'ingredient-grenadine'};
export function ingredientArtwork(id:string):string {
  return existing[id]?`./assets/${existing[id]}.webp`:`./assets/workbench/ingredient-${id}.webp`;
}
export function techniqueArtwork(kind:string):string {
  return `./assets/workbench/tool-${({stir:'stir',shake:'shake',foam:'foam',strain:'strain'} as Record<string,string>)[kind]??'stir'}.webp`;
}

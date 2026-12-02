import type { Ingredient } from '../domain/catalog';
import { ingredientArtwork } from '../domain/workbenchArtwork';

export function IngredientArt({ingredient}:{ingredient:Ingredient}){
  return <img className="photo-ingredient" src={ingredientArtwork(ingredient.id)} alt="" draggable={false}/>;
}

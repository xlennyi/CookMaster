import { Ingredient } from "./Ingredient";
import { NutritionInfo } from "./NutritionInfo";

export class Recipe {
    id: number = 0;
    title: string = "";
    description: string = "";
    category: string = "";
    prepTime: number = 0;
    servings: number = 0;
    rating: number = 0;
    isFavorite: boolean = false;
    createdAt: Date = new Date();
    tags: string[] = [];
    nutrition: NutritionInfo = new NutritionInfo();
    ingredients: Ingredient[] = [];
    preparationSteps: string[] = [];
}
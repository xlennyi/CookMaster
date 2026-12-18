import "./App.css"
import { recipes } from "./data/recipes";
import NutritionBadge from "./components/NutritionBadge";

function App() {
    return (
        <div>
            <h1>Przepisy</h1>
            <div className="recipes-list">
                {recipes.map(recipe => (
                    <div className="recipe" key={recipe.id}>
                        <h3 className="recipe-title">{recipe.title} <b>(id: {recipe.id})</b></h3>
                        <p className="recipe-description">{recipe.description}</p>
                        <p className="recipe-category">Kategoria: {recipe.category}</p>
                        <p className="recipe-preptime">Czas przygotowania: {recipe.prepTime} min</p>
                        <p className="recipe-rating">Ocena: {recipe.rating}</p>
                        <NutritionBadge 
                            nutrition = {recipe.nutrition}
                            compact = {false}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
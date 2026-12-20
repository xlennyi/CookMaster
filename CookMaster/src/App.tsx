import {useEffect, useState} from 'react';
import type {Recipe} from './models/Recipe';
import NutritionBadge from "./components/NutritionBadge";
import StarRating from './components/StarRating';
import testImage from "./assets/test.jpg"


function App() {
    const [recipes, setRecipes] = useState<Recipe[]>([]);

    useEffect(() => {
        fetch("http://localhost:3001/recipes")
            .then((res) => res.json())
            .then((data) => setRecipes(data));
    }, []);

    function changeRating(id: number, rating: number) {
        const updatedRecipes = recipes.map(recipe => {
            if (recipe.id === id) {
                return { ...recipe, rating: rating };
            }

            return recipe;
        });

        setRecipes(updatedRecipes);
    }

    return (
        <main className="max-w-7xl mx-auto p-6 flex flex-col gap-6 bg-surface-bg">
            <header className="text-center border-rosewood-300 border-b-2 pb-4">
                    <h1 className="text-5xl font-bold">Cook
                        <span className="text-rosewood-400">Master</span>
                    </h1>
            </header>
            <div className="flex flex-wrap gap-5">
                {recipes.map(recipe => (
                    // Zmienic to pozniej na grida bo responsywnosc kuleje :/
                    <div className="w-[calc(33.33%-14px)] rounded-2xl bg-rosewood-800 border border-rosewood-700" key={recipe.id}>
                        <div className="flex items-center justify-between p-5">
                            <h3 className="font-bold text-2xl text-rosewood-100">{recipe.title}
                                {/*<b>(id: {recipe.id})</b>*/}
                            </h3>
                            <button type="button" className="bg-rosewood-900 p-2 rounded-xl border border-rosewood-700 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="fill-rosewood-400">
                                <path
                                    d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                            </svg>
                            </button>
                        </div>
                        <img className="w-full h-64 object-cover" src={testImage} alt="Testowe zdj dania"/>
                        <div className="p-5">
                            <p className="font-bold text-lg pb-2">{recipe.description}</p>
                            <p><b>Kategoria:</b> {recipe.category}</p>
                            <p><b>Czas przygotowania:</b> {recipe.prepTime} min</p>
                            <div className="flex gap-2"><b>Ocena:</b>
                                <StarRating rating={recipe.rating} onRatingChange={(rating) => changeRating(recipe.id, rating)}/></div>
                            <p><b>Wartości odżywcze:</b></p>
                        <NutritionBadge
                            nutrition={recipe.nutrition}
                            compact={false}
                        />
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default App;
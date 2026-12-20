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
                    <div className="w-[calc(33.33%-14px)] rounded-2xl bg-rosewood-800 border border-rosewood-700" key={recipe.id}>
                        <h3 className="font-bold text-2xl p-5 text-rosewood-100">{recipe.title}
                            {/*<b>(id: {recipe.id})</b>*/}
                        </h3>
                        <img className="w-full h-64 object-cover" src={testImage} alt="Testowe zdj dania" />
                        <div className="p-5">
                        <p className="font-bold text-lg pb-2">{recipe.description}</p>
                            <p><b>Kategoria:</b> {recipe.category}</p>
                            <p><b>Czas przygotowania:</b> {recipe.prepTime} min</p>
                            <StarRating
                                rating={recipe.rating}
                                onRatingChange={(rating) => changeRating(recipe.id, rating)}
                            />
                            <p><b>Wartosci odzywcze:</b></p>
                            <p className="">
                        <NutritionBadge
                            nutrition={recipe.nutrition}
                            compact={false}
                        />
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default App;
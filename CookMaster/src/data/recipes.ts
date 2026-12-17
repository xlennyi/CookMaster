import { Recipe } from "../models/Recipe";

export const recipes: Recipe[] = [
    {
        id: 0,
        title: "Zupa z elfów i cebuli",
        description: "Dobra, chcesz jeść?",
        category: "Zupy",
        prepTime: 320,
        servings: 4,
        rating: 5,
        isFavorite: true,
        createdAt: new Date(),
        tags: ["zupa", "dobre"],
        nutrition: {
            calories: 650,
            protein: 15,
            fat: 30,
            carbs: 10
        },
        ingredients: [
            { id: 0, name: "Elf", amount: 1, unit: "szt."},
            { id: 1, name: "Cebula", amount: 2, unit: "kg"}
        ],
        preparationSteps: [
            "Obierz cebule",
            "Ugotuj elfa",
            "Dodaj cebule",
            "Gotuj razem 3h"
        ]
    },
    {
        id: 1,
        title: "Zupa z cebuli i elfów",
        description: "Chcesz jeść? Bo dobra",
        category: "Inne",
        prepTime: 360,
        servings: 5,
        rating: 4,
        isFavorite: false,
        createdAt: new Date(),
        tags: ["zupa", "gorsze"],
        nutrition: {
            calories: 800,
            protein: 10,
            fat: 40,
            carbs: 5
        },
        ingredients: [
            { id: 0, name: "Elf", amount: 1, unit: "szt."},
            { id: 1, name: "Cebula", amount: 2, unit: "kg"}
        ],
        preparationSteps: [
            "Obierz cebule",
            "Ugotuj elfa",
            "Dodaj cebule",
            "Gotuj razem 3h"
        ]
    }
];
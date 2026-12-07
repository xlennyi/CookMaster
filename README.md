# ==CookMaster== Temat projektu: 19. Serwis z przepisami kulinarnymi (React)  
Skład zespołu:  
- Kacper S  
- Kacper H  
- Szymon N  
  
Funkcjonalności:  
- Dodawanie przepisu  
- Edycja przepisu  
- Usuwanie przepisu  
- Wyświetlanie szczegółowe przepisu  
- Wyszukiwanie przepisów (po nazwie)  
- Filtrowanie przepisów  
- Sortowanie przepisów (rosnąco/malejąco)  
- Ulubione przepisy  
- Przeliczanie składników (na wybraną liczbę porcji)  
- Walidacja formularzy   
- Ocenianie przepisów  
- Losowanie przepisu  
  
Klasy i pola:  
- Recipe  
    - id: number  
    - title: string  
    - description: string  
    - category: string  
    - prepTime: number  
    - servings: number  
    - rating: number  
    - isFavorite: boolean  
    - createdAt: Date  
    - tags: string[]  
    - nutrition: NutritionInfo  
    - ingredients: Ingredient[]  
    - preparationSteps: string[]  
  
- Ingredient  
    - id: string  
    - name: string  
    - amount: number  
    - unit: string  
  
- NutritionInfo  
    - calories: number  
    - protein: number  
    - fat: number  
    - carbs: number  

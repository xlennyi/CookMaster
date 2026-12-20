# Architektura aplikacji **CookMaster**

**Temat:** 19. Serwis z przepisami kulinarnymi - React  
**Skład:** Kacper S, Kacper H, Szymon N

**Aplikacja składa się z trzech warstw:**

- **Serwisy i store:** obsługa API, globalny stan w architekturze Flux i funkcje pomocnicze.
- **Komponenty główne:** strony ze stanem lokalnym. Łączą się ze storem i serwisami, a dane podają niżej.
- **Komponenty prezentacyjne:** bez własnego stanu i bez dostępu do serwisów. Biorą dane z propsów i zwracają zdarzenia wyżej przez callbacki.

**1. Serwisy i stan**

- **recipeApiService:** obsługa zapytań HTTP do json-server: GET, POST, PUT, PATCH, DELETE. Przesyła obiekty Recipe, częściowe dane do PATCH oraz id jako number.
- **recipeStore:** globalny stan w Redux Toolkit jako Flux. Trzyma tablicę Recipe[], odbiera akcje ze stron i wywołuje recipeApiService.
- **recipeHelperService:** logika pomocnicza: przeliczanie Ingredient[] pod liczbę porcji, losowanie id przepisu i walidacja formularza.

**2. Komponenty główne, ze stanem i dostępem do serwisów**

- **App:** konfiguracja routingu, pobranie listy z recipeStore i losowanie przepisu przez recipeHelperService
- **RecipeListPage:** ścieżka / (home). Bierze przepisy z recipeStore, w stanie lokalnym trzyma frazę wyszukiwania, filtr i sortowanie
- **FavoritesPage:** ścieżka /favorites. Pobiera z recipeStore przepisy z isFavorite ustawionym na true
- **RecipeDetailsPage:** ścieżka /recipes/:id. Pobiera przepis po id z recipeStore, przelicza składniki przez recipeHelperService, w stanie trzyma liczbę porcji oraz zaznaczone składniki i kroki
- **RecipeFormPage:** ścieżki /add i /edit/:id. W stanie trzyma pola formularza i błędy, sprawdza je w recipeHelperService i wysyła obiekt Recipe do recipeStore

**3. Komponenty prezentacyjne, bez stanu i bez serwisów**

- **Navbar:** props: favoritesCount: number. Callback: losowanie przepisu do App
- **FilterBar:** props: wyszukiwanie, filtr i sortowanie jako string i string[]. Callbacki: zmiana filtrów i sortowania do RecipeListPage
- **RecipeCard:** reużywalny w RecipeListPage i FavoritesPage. Props: recipe: Recipe. Callbacki: ulubione, ocena, usunięcie
- **NutritionBadge:** reużywalny w RecipeCard i RecipeDetailsPage. Props: nutrition: NutritionInfo, compact: boolean. Tylko wyświetla makro
- **StarRating:** reużywalny w RecipeCard i RecipeDetailsPage. Props: rating: number. Callback: zmiana oceny jako number
- **IngredientList:** props: ingredients: Ingredient[], checkedIds: number[]. Callback: zaznaczenie składnika
- **StepList:** props: steps: string[], checkedIndices: number[]. Callback: zaznaczenie kroku

**4. Schemat zależności**

![Schemat zależności](./schemat.png)
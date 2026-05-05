import { useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Spinner from '../components/Spinner';
import { useFavorites } from '../context/FavoritesContext';
import useFetch from '../hooks/useFetch';
import type { RecipeDetail } from '../types';

interface RecipeResponse {
  meals: RecipeDetail[];
}

function RecipeDetailPage() {
  const { recipeId } = useParams();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const { data, loading, error } = useFetch<RecipeResponse>(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  const recipe = data?.meals?.[0];

  if (!recipe) {
    return <p>Recipe not found.</p>;
  }

  const favorite = isFavorite(recipe.idMeal);

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  function handleFavoriteClick() {
    if (favorite) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe.idMeal);
    }
  }

  return (
    <section className="recipe-detail">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <div>
        <h1>{recipe.strMeal}</h1>

        <p>
          <strong>Category:</strong> {recipe.strCategory}
        </p>

        <p>
          <strong>Area:</strong> {recipe.strArea}
        </p>

        <button onClick={handleFavoriteClick}>
          {favorite
            ? 'Remove from Favorites'
            : 'Add to Favorites'}
        </button>

        <h2>Ingredients</h2>

        <ul>
          {ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>


        <h2>Instructions</h2>

        <p>{recipe.strInstructions}</p>
      </div>
    </section>
  );
}

export default RecipeDetailPage;
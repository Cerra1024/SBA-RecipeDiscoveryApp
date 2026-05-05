import { Link } from 'react-router-dom';
import type { Meal } from '../types';

function RecipeCard({ meal }: { meal: Meal }) {
  return (
    <article className="card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <div className="card-content">
        <h3>{meal.strMeal}</h3>
        <Link className="button-link" to={`/recipe/${meal.idMeal}`}>
          View Recipe
        </Link>
      </div>
    </article>
  );
}

export default RecipeCard;

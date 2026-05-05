import { useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import useFetch from '../hooks/useFetch';
import type { Meal } from '../types';

interface MealsResponse {
  meals: Meal[];
}

function CategoryPage() {
  const { categoryName } = useParams();

  const { data, loading, error } = useFetch<MealsResponse>(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>{categoryName} Recipes</h1>

      <div className="grid">
        {data?.meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </section>
  );
}

export default CategoryPage;

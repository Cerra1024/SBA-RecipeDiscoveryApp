import { useSearchParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import RecipeCard from '../components/RecipeCard';
import Spinner from '../components/Spinner';
import useFetch from '../hooks/useFetch';
import type { Meal } from '../types';

interface SearchResponse {
  meals: Meal[] | null;
}

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  const { data, loading, error } = useFetch<SearchResponse>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>Search Results for "{query}"</h1>

      {!data?.meals && <p>No recipes found. Try another search.</p>}

      <div className="grid">
        {data?.meals?.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </section>
  );
}

export default SearchPage;

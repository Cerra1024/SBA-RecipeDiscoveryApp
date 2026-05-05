import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import Spinner from '../components/Spinner';
import useFetch from '../hooks/useFetch';
import type { Category } from '../types';

interface CategoriesResponse {
  categories: Category[];
}

function HomePage() {
  const { data, loading, error } = useFetch<CategoriesResponse>(
    'https://www.themealdb.com/api/json/v1/1/categories.php'
  );

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>Explore Recipe Categories</h1>
      <p>Choose a category to discover meals you can cook.</p>

      <div className="grid">
        {data?.categories.map((category) => (
          <article className="card" key={category.idCategory}>
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
            />
            <div className="card-content">
              <h3>{category.strCategory}</h3>
              <p>{category.strCategoryDescription.slice(0, 120)}...</p>
              <Link
                className="button-link"
                to={`/category/${category.strCategory}`}
              >
                View Meals
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HomePage;

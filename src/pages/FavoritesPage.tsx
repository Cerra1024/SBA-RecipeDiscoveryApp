import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function FavoritesPage() {
  const { favoriteIds } = useFavorites();

  if (favoriteIds.length === 0) {
    return (
      <section>
        <h1>Your Favorite Recipes</h1>
        <p>You have no favorites yet.</p>
        <Link className="button-link" to="/">
          Browse Categories
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Your Favorite Recipes</h1>
      <p>You saved {favoriteIds.length} recipe(s).</p>

      <div className="favorites-list">
        {favoriteIds.map((id) => (
          <Link key={id} className="button-link" to={`/recipe/${id}`}>
            View Recipe #{id}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default FavoritesPage;

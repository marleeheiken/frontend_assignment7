import { useState, useEffect } from 'react';
// 1. Import the custom hook to use the Watchlist context 
import { useWatchlist } from '../contexts/MovieContext';

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  // 2. Use context to manage "Want to Watch" list
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteMovie')) || [];
    const isMovieFavorite = favorites.some(fav => fav.id === movie.id);
    setIsFavorite(isMovieFavorite);
  }, [movie.id]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteMovie')) || [];
    
    if (isFavorite) {
      const updatedFavorites = favorites.filter(fav => fav.id !== movie.id);
      localStorage.setItem('favoriteMovie', JSON.stringify(updatedFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(movie);
      localStorage.setItem('favoriteMovie', JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  const toggleWatchlist = () => {
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };
  
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-details">
          <span className="movie-rating">⭐ {movie.vote_average}</span>
          <span className="movie-year">{movie.release_date.substring(0, 4)}</span>
        </div>
        <div className="button-container">

          <button 
            className={`favorite-button ${isFavorite ? 'favorited' : ''}`}
            onClick={toggleFavorite}
            >
            {isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          </button>
          <button 
            className={`watchlist-button ${isInWatchlist(movie.id) ? 'watchlisted' : ''}`}
            onClick={toggleWatchlist}
          >
            {isInWatchlist(movie.id) ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </button>
        </div>

      </div>
    </div>

    
  );
};

export default MovieCard;



import { createContext, useState, useContext, useEffect } from 'react';

// 1. Create the Context
const MovieContext = createContext();

// 2. Create a custom hook for consuming the Context
export function useWatchlist() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useWatchlist must be used within WarchlistProvider');
  }
  return context;
};

// 3. Create the Provider component
export function WatchlistProvider({ children }) {
    //const [watchlist, setWatchlist] = useState([]);

    // Initialize state from localStorage 
    const [watchlist, setWatchlist] = useState(() => {
        const saved = localStorage.getItem('movieWatchlist');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to localStorage whenever watchlist changes 
    useEffect(() => { 
        localStorage.setItem('movieWatchlist', JSON.stringify(watchlist)); 
      }, [watchlist]);

    const addToWatchlist = (movie) => {
        if (!watchlist.some(r => r.id === movie.id)) {
        setWatchlist(prev => [...prev, movie]);
        }
    };

    const removeFromWatchlist = (movieId) => {
        setWatchlist(prev => prev.filter(movie => movie.id !== movieId));
    };

    const isInWatchlist = (movieId) => {
        return watchlist.some(movie => movie.id === movieId);
    };

  const value = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};
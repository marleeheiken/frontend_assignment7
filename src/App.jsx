import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import Watchlist from './pages/Watchlist';

import './App.css';
import { searchMovies } from './services/movieService'; 
import { useState } from 'react';
// 1. Import Context  
import { WatchlistProvider } from './contexts/MovieContext'; 



function App() {

  // Create search state
  const [searchResults, setSearchResults] = useState(null); 
  // Handler function to query search
  const handleSearch = async (query) => { 
    const results = await searchMovies(query); 
    setSearchResults(results); 
  }; 

  return (
    <WatchlistProvider>
      <Router>
        <div className="app">
          <Header onSearch={handleSearch}/>
          <Routes>
            <Route path="/" element={<Home searchResults={searchResults}/>} />
            <Route path="/favorites" element={<Favorites />} />            
            <Route path="/watchlist" element={<Watchlist />} />

          </Routes>
        </div>
      </Router>
    </WatchlistProvider>

  );
};

export default App;
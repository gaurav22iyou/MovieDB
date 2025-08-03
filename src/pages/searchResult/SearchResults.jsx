import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import './SearchResult.css'
import MovieCard from '../../components/moviecard/MovieCard';


const SearchResults = () => {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const API_KEY = "c45a857c193f6302f2b5061c3b85e743";


  console.log(query);
  useEffect(() => {
    setResults([]); 
    axios
      .get(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`)
      .then(res => setResults(res.data.results))
      .catch(err => console.error(err));
  }, [query]);

  return (
    <div className='searchResult'>
      <h2>Results for "{query}"</h2>
      <div className="movie-grid">
        {results.length > 0
          ? results.map(movie => <MovieCard key={movie.id} movie={movie} />)
          : <p>No results found.</p>}
      </div>
    </div>
  );
};


export default SearchResults
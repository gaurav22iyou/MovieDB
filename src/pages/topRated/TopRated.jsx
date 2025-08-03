import { useEffect, useState } from 'react';
import axios from 'axios';
import './TopRated.css'
import Pagination from '../../components/pagination/Pagination';
import MovieCard from '../../components/moviecard/MovieCard';


const TopRated = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const API_KEY = "c45a857c193f6302f2b5061c3b85e743";

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`)
      .then(res => setMovies(res.data.results))
      .catch(err => console.error(err));
  }, [page]);

  return (
    <div className='topRated'>
      <h2>Top Rated Movies</h2>
      <div className="movie-grid">
        {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      <Pagination currentPage={page} onPageChange={setPage} />
    </div>
  );
};

export default TopRated;

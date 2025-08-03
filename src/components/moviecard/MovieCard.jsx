import React from 'react';
import './MovieCard.css';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="movieCard">
      <Link to={`/movie/${movie.id}`}>
        <div className="image-container">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
          <div className="overlay">
            <h3>{movie.title}</h3>
            <p>⭐ {movie.vote_average}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;

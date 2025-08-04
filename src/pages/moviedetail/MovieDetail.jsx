import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import './MovieDetail.css';
import { MdOutlinePlaylistAdd } from "react-icons/md";
import { SlPlaylist } from "react-icons/sl";


const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [cast, setCast] = useState([]);

  const navigate = useNavigate();
  const API_KEY = "c45a857c193f6302f2b5061c3b85e743";
  const IMAGE_URL = "https://image.tmdb.org/t/p/original";

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`)
      .then(res => setMovie(res.data))
      .catch(err => console.error(err));

    axios
      .get(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`)
      .then(res => setCast(res.data.cast.slice(0, 8)))
      .catch(err => console.error(err));
  }, [id]);

  return (
    <div className="movieDetail">
      <div className="movieDetailTitle">
        <h2>{movie.title}</h2>
         <br />

        <div className="backdrop-container">
          <img
            src={`${IMAGE_URL}${movie.backdrop_path}`}
            alt={movie.title}
            className="backdrop-image"
          />
         
          <div className="backdrop-overlay">
            <button> Add To Playlist &nbsp;<MdOutlinePlaylistAdd /></button>
            <button>View Playlist &nbsp;<SlPlaylist /></button>
          </div>
        </div>
        <br /><br />


        <p>Overview: {movie.overview}</p>
        <p>Release Date: {movie.release_date}</p>
        <p>Runtime: {movie.runtime} minutes</p>

        <div className="genre-list">
          <p>Movie Genre:</p>
          {movie.genres && movie.genres.map(genre => (
            <span key={genre.id} className="genre-item">
              {genre.name.split(" ").join(",")},
            </span>
          ))}
        </div>
        <br /><br />
        <hr />
      </div>

      <h3>Top Cast</h3>
      <div className="cast-grid">
        {cast.map(actor => (
          <div className="castImg" key={actor.id}>
            <img src={`${IMAGE_URL}${actor.profile_path}`} alt={actor.name} />
            <p>Actor Name: {actor.name}</p>
            <p>Character: {actor.character}</p>
          </div>
        ))}
      </div>

      <button className='backToHome' onClick={() => navigate('/')}>Back To Home</button>
    </div>
  );
};

export default MovieDetail;

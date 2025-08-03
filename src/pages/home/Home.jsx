import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Pagination from '../../components/pagination/Pagination';
import MovieCard from '../../components/moviecard/MovieCard';
import { MdOutlinePlayCircle } from "react-icons/md";

import './home.css'
import { Navigate, useNavigate } from 'react-router-dom';


const Home = () => {

    const [movies, setMovies] = useState([]);
    const [page, setPage] = useState(1);
    const navigate = useNavigate();

    console.log(movies);
    const API_KEY = "c45a857c193f6302f2b5061c3b85e743";


    useEffect(() => {
        axios
            .get(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`)
            .then((res) => setMovies(res.data.results))
            .catch((err) => console.error(err));
    }, [page]);


    return (
        <>
            <div className='overlayImg'>
                <img src="https://is1-ssl.mzstatic.com/image/thumb/Features211/v4/c6/33/d4/c633d481-59cc-fbda-9940-5609dd9b94d3/0adec9b-17f5-448b-aeb3-7d4a24758138.png/2400x1350sr.webp" style={{ width: "100vw", height: "120vh", filter: "  brightness(65%)" }} alt="" />
                <div className="overlayHome">
                    <h1>Movie DB</h1>
                    <p>Enhance Your Vision with a Broader Spectrum</p>
                    <button className='streamNow' onClick={() => navigate('/upcoming')} ><MdOutlinePlayCircle />&nbsp;Stream Now</button>
                </div>

            </div>
            <div className='home'>

                <h2>Popular Movies</h2>
                <div className="movie-grid">
                    {movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
                </div>

                <Pagination currentPage={page} onPageChange={setPage} />


            </div>
        </>
    )
}

export default Home
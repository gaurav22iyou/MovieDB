import { useState } from 'react'
import './index.css'
import Navbar from './components/navbar/Navbar'
import TopRated from './pages/topRated/TopRated'

import SearchResults from './pages/searchResult/SearchResults'
import Home from './pages/home/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MovieDetail from './pages/moviedetail/MovieDetail'
import Upcoming from './pages/upcoming/Upcoming'

function App() {

  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/top-rated" element={<TopRated />} />

          <Route path="/upcoming" element={<Upcoming />} />
          <Route path="/movie/:id" element={<MovieDetail/>} />
          <Route path="/search/:query" element={<SearchResults />} />
        </Routes>
      </BrowserRouter>
    
  )
}

export default App

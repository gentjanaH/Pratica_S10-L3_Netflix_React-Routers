import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap-icons/font/bootstrap-icons.css"
import NetflixNav from './components/NetflixNav.jsx'
import './App.css'
import NetflixFooter from "./components/NetflixFooter.jsx"
import NetflixMain from "./components/NetflixMain.jsx"
import TvShows from "./components/TvShows.jsx"
import MovieDetails from "./components/MovieDetails.jsx"
import NotFound from "./components/NotFound.jsx"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from 'react'


const App = function () {

  const [selectedMovie, setSelectedMovie] = useState(null)

  return (
    <>
      <BrowserRouter>
        <NetflixNav />
        <Routes>

          <Route path="/" element={<NetflixMain onMovieSelect={setSelectedMovie} />} />
          <Route path="/TvShows" element={<TvShows onMovieSelect={setSelectedMovie} />} />
          <Route path="/MovieDetails/:id" element={<MovieDetails movie={selectedMovie} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <NetflixFooter />
      </BrowserRouter>
    </>
  )
}

export default App

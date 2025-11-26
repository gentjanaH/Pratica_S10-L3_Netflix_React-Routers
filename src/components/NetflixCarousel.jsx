import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"
import { Image, Row, Col, Placeholder } from 'react-bootstrap';



const NetflixCarousel = function ({ query, onMovieSelect }) {

    const [movies, setMovies] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const getMoovies = (searchQuery) => {
        const URL = `https://www.omdbapi.com/?apikey=b0e8895d&s=${searchQuery}`
        fetch(URL)
            .then((response) => {
                if (response.ok) {
                    return response.json()

                } else {
                    throw new Error("Errore nella chiamata API", response.status)
                }

            })
            .then((data) => {

                console.log(data)
                setMovies(data.Search)
                setLoading(false)
            })
            .catch(error => console.log(error))

    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLoading(true)
        getMoovies(query)
    }, [query])



    return (

        <Row className="flex-nowrap overflow-auto align-items-center">

            {loading ? [...Array(6)].map((_, i) => (
                <Col key={i} xs={4} md={2}>
                    <Placeholder animation="glow">
                        <Placeholder className="bg-secondary" style={{ height: "200px", width: "200px" }} />
                    </Placeholder>
                </Col>
            )) : movies
                .filter((movie) => movie.Type === "movie")
                .map((movie) => (
                    <Col key={movie.imdbID} xs={4} md={2} height={"200px"} className="me-2">
                        <Image
                            src={movie.Poster}
                            className=" img-fluid w-100"
                            rounded
                            alt={movie.Title}
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                                onMovieSelect(movie)
                                // navigate(`./MovieDetails/${movie.imdbID}`)
                                navigate("/MovieDetails")
                            }}
                        />
                    </Col>
                ))}
        </Row>



    )

}
export default NetflixCarousel;
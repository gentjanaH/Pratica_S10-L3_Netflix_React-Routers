import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { useNavigate } from "react-router-dom"

const MovieDetails = function ({ movie }) {


    const navigate = useNavigate()

    return (

        <Container>
            <Row className="justify-content-center my-3">
                <Col xs={12} md={4}>
                    <Card >
                        <Card.Img variant="top" src={movie.Poster} />
                        <Card.Body>
                            <Card.Title>{movie.Title}</Card.Title>
                            <Card.Text>
                                {movie.Year}
                            </Card.Text>
                            <Button variant="primary"
                                onClick={

                                    () => navigate('/')
                                }
                            >
                                Torna in Home</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>



    )
}

export default MovieDetails
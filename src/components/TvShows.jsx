import { Container, Row, Col, Carousel } from 'react-bootstrap';
import NetflixCarousel from "./NetflixCarousel";

const TvShows = function (props) {
    return (
        <Container fluid className="bg-dark text-light flex-grow-1">
            <Row className="ms-1">
                <Col xs={12}>
                    <h5 className="mt-3">Trending Now</h5>
                </Col>
                <Col>
                    {/* carosello */}
                    <Carousel indicators={false} className="">
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="friend" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="The Boys" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>

                    </Carousel>


                </Col>
            </Row>
            <Row className="ms-1  hide-scrollbar ">
                <Col xs={12}>
                    <h5 className="mt-3">Watch It Again</h5>
                </Col>
                <Col>
                    {/* carosello */}

                    <Carousel indicators={false}>
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="Dragon Ball Z" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="Naruto" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>

                    </Carousel>

                </Col>
            </Row>
            <Row className="ms-1  hide-scrollbar ">
                <Col xs={12}>
                    <h5 className="mt-3">New Releases</h5>

                </Col>
                <Col>
                    {/* carosello */}

                    <Carousel indicators={false}>
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="Naruto" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>
                        <Carousel.Item>
                            {/* slide */}
                            <NetflixCarousel query="The Boys" onMovieSelect={props.onMovieSelect} />
                        </Carousel.Item>


                    </Carousel>

                </Col>
            </Row>
        </Container>
    )
}

export default TvShows
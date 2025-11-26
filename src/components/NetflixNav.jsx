
import { Container, Nav, Navbar } from 'react-bootstrap';
import { useState } from "react";
import SottosezioneNav from "./SottosezioneNav";
import NetflixIconsNav from "./NetflixIconsNav";
import { Link, useLocation } from "react-router-dom";


const NetflixNav = function () {

    const [sezioneCorrente, setSezioneCorrente] = useState("Home")

    const cambiaSezione = (testo) => {
        setSezioneCorrente(testo)
    }

    return (
        <>
            <Navbar expand="lg" bg="dark" variant="dark">
                <Container fluid >
                    <Navbar.Brand href="#home">
                        <img src="public/logo.png" alt="logo" width={"110px"} height={"50px"} />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Link to="/" className="nav-link" onClick={() => cambiaSezione("Home")} >Home</Link>
                            <Link to="/TvShows" className="nav-link" onClick={() => cambiaSezione("TV shows")} >TV shows</Link>
                            <Link to="/Movies" className="nav-link" onClick={() => cambiaSezione("Movies")} >Movies</Link>
                            <Link to="/RecentlyAdded" className="nav-link" onClick={() => cambiaSezione("Recently Added")} >Recently Added</Link>
                            <Link to="/MyList" className="nav-link" onClick={() => cambiaSezione("My List")} >My List</Link>

                        </Nav>
                    </Navbar.Collapse>
                    <NetflixIconsNav />
                </Container>
            </Navbar>
            <SottosezioneNav sezioneCorrente={sezioneCorrente} />
        </>
    );

}

export default NetflixNav;
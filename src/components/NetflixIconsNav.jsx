import SearchMovie from "./SearchMovie";

function NetflixIconsNav() {
    return (
        <div className="d-none d-lg-flex  justify-content-evenly align-items-center">
            <SearchMovie />
            <a href="#"> <i className="bi bi-search text-light"></i></a>
            <a className="nav-link  text-light" href="#">KIDS</a>
            <a href="#">  <i className="bi bi-bell  text-light"></i></a>

            <div className="dropdown  text-light">
                <a
                    className="btn btn-transparent dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <img src="public/kids_icon.png" alt="icona-kids" width="30px" />
                </a>
            </div>
        </div>
    );
}

export default NetflixIconsNav;

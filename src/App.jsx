import { Link, NavLink, Outlet } from 'react-router'
import Search from './components/Search'
import {SearchProvider} from './Context/SearchContext'

function App() {
  return (
    <>
      <SearchProvider>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
          <div className="container">
            <Link className="navbar-brand text-danger fw-bold" to="/">Movie House</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className="nav-link active" to="/movies">Movies</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">TV Shows</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">People</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">Awards</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/">More</NavLink>
                </li>
              </ul>
              
                <Search />
            </div>
          </div>
        </nav>

        <Outlet/>

        <footer className="bg-light text-center text-lg-start mt-5">
          <div className="container text-center">
            <p className="text-muted py-3">© 2024 Movie House. All rights reserved.</p>
          </div>
        </footer>
      </SearchProvider>
    </>
  )
}

export default App

import React from 'react'
import {Link} from 'react-router'

function Home() {
    return (
        <div className='home-bg'>
            <div className="container">
                <div className="row justify-content-center align-items-center" style={{height: '100vh'}}>
                    <div className="col-md-7">
                        <h1 className='text-white text-center display-4 fw-bold'>Welcome to Movie House</h1>
                        <p className='text-white text-center lead'>Discover the world of movies, TV shows, and entertainment with us. Explore our extensive collection and stay updated with the latest releases.</p>
                        <div className='text-center'>
                            <Link to="/movies" className='btn btn-danger btn-lg'>Explore Movies</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home

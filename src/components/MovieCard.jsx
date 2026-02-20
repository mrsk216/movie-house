import React from 'react'
import {Link} from 'react-router'

function MovieCard({ data }) {
  return (
    <>
      <Link to={'/movies/'+data.id}>
        <div className='card'>
          <img src={data.poster} alt='{ data.title }' className='movie-card-image'/>
          <div className="card-body position-relative">
            <small className='movie-card-circle fw-bold'>{ data.imdbRating }</small>
            <h6 className='movie-card-title'>{ data.title }</h6>
            <p>{ data.year }</p>
          </div>
        </div>
      </Link>
    </>
  )
}

export default MovieCard

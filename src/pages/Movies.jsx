import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import {SearchContext} from '../Context/SearchContext'
import MovieCard from './../components/MovieCard'
import Slider from "react-slick";

function Movies() {
    const searchData = useContext(SearchContext)
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);
    useEffect(() => {
        async function fetchMovies() {
            try {
                const response = await axios.get('https://fooapi.com/api/movies');
                setMovies(response.data.data);
                setLoading(false);
                response.data.data.forEach(element => {
                    console.log(element.rated);
                });
            } catch (error) {
                console.error('Error fetching movies:', error);
            }
        }

        fetchMovies();
    }, [searchData])


    //Filters
    const handleRated = async (rated) => {
        try {
            setMovies([]);
            const response = await axios.get('https://fooapi.com/api/movies');
            const filterByRated = response.data.data.filter((element) => element.rated === rated);
            setMovies(filterByRated);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    }

    const handleYear = async (years) => { 
        try {
            const [startY, endY] = years.split(",").map(Number);
            setMovies([]);
            const response = await axios.get('https://fooapi.com/api/movies');
            const filterByYear = response.data.data.filter((element) => element.year >= startY && element.year <= endY);
            setMovies(filterByYear);
        } catch (error) {
            console.error('Error fetching movies:', error);
        }
    }

    //Slider
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
    };

    return (
        <div className='container'>
            <div className="row mt-5">
                <div className="col-md-3">
                    <div className='card'>
                        <div className="card-body p-0">
                            <h2 className='p-3'>Filters</h2>
                            <div className='border-top border-bottom p-3'>
                                <h6>Rated</h6>
                                <label className='d-block'><input type="radio" name="rated" onChange={(e) => handleRated(e.target.value)} value="R" /> R</label>
                                <label className='d-block'><input type="radio" name="rated" onChange={(e) => handleRated(e.target.value)} value="PG-13" /> PG-13</label>
                                <label className='d-block'><input type="radio" name="rated" onChange={(e) => handleRated(e.target.value)} value="Approved" /> Approved</label>
                                <label className='d-block'><input type="radio" name="rated" onChange={(e) => handleRated(e.target.value)} value="PG" /> PG</label>
                                <label className='d-block'><input type="radio" name="rated" onChange={(e) => handleRated(e.target.value)} value="Not Rated" /> Not Rated</label>
                            </div>
                            <div className='border-top border-bottom p-3'>
                                <h6>Year</h6>
                                <label className='d-block'><input type="radio" name="year" onChange={(e) => handleYear(e.target.value)} value="1971,2000" /> 1971 to 2000</label>
                                <label className='d-block'><input type="radio" name="year" onChange={(e) => handleYear(e.target.value)} value="2001,2010" /> 2001 to 2010</label>
                                <label className='d-block'><input type="radio" name="year" onChange={(e) => handleYear(e.target.value)} value="2011,2020" /> 2011 to 2020</label>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-9">
                    <Slider {...settings}>
                        <div>
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXWsfMZJrNWuvVwViRb-WRiRpJOgdkm8patA&s' style={{ width: '100%', height: ' 250px' }}/>
                        </div>
                        <div>
                            <img src='https://w0.peakpx.com/wallpaper/514/858/HD-wallpaper-the-godfather.jpg' style={{ width: '100%', height: ' 250px' }}/>
                        </div>
                        <div>
                            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4shlmdbZ9mbAW9-eedA0QvWoLpuvMF4fdOw&s' style={{ width: '100%', height: ' 250px' }}/>
                        </div>
                    </Slider>
                    {!loading && <div className='row'>
                        {!searchData.query && movies && movies?.map((movie) => (
                            <div key={movie.id} className="col-md-3 mb-3">
                                <MovieCard data={movie} />
                            </div>
                        ))}
                        {searchData.query &&
                            <div key={searchData.query.id} className="col-md-2 mb-3">
                                <MovieCard data={searchData.query} />
                            </div>
                        }
                    </div>}
                    {loading && <h1 className='text-center'>Loading...</h1>}
                </div>
            </div>
        </div>
    )
}

export default Movies

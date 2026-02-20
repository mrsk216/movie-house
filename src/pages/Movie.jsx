import React, {useState, useEffect} from 'react'
import {useParams, Link} from 'react-router'
import axios from 'axios'
import { AiOutlineMenuUnfold } from "react-icons/ai";
import { FaHeart, FaPlay } from "react-icons/fa";
import { IoIosBookmark } from "react-icons/io";

function Movie() {
    const {id} = useParams();
    const [movie, setMovie] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get("https://fooapi.com/api/movies");
            const filteredData = response.data.data.filter((d) => d.id === id);
            
            setMovie(filteredData);
        }

        fetchData();
    },[id]);

    return (
        <>
            {movie?.map(data => (
                <div className='bg-t-secondary py-4'>
                    <div className='container'>
                        <div key={data.id} className="row">
                            <div className="col-md-3">
                                <img src={data.poster} alt={data.title} className='img-fluid rounded-2'/>
                            </div>
                            <div className="col-md-9">
                                <h3>{data.title} <span className='fw-normal'>({data.year})</span></h3>
                                <div className='d-flex align-items-center gap-3'>
                                    <small className='border p-1'>{data.rated}</small>
                                    <small>{data.released} ({data.country})</small>
                                    <ul className='d-flex align-items-center gap-5 m-0'>
                                        <li><small>{data.genre}</small></li>
                                        <li><small>{data.runtime}</small></li>
                                    </ul>
                                </div>
                                <div className='d-flex align-items-center gap-2 my-3'>
                                    <div className='movie-card-circle fw-bold position-static' style={{ width: '50px', height: '50px' }}>{data.imdbRating}</div>
                                    <span>IMDB Rating</span>
                                </div>
                                <div className='d-flex align-items-center gap-3 mt-3 mb-5'>
                                    <Link to="#" className='icons-circle'><AiOutlineMenuUnfold/></Link>
                                    <Link to="#" className='icons-circle'><FaHeart /></Link>
                                    <Link to="#" className='icons-circle'><IoIosBookmark /></Link>
                                    <Link to="#" className='text-dark ms-3'><FaPlay /> Play Trailer</Link>
                                </div>
                                <p className='text-secondary'><i>Prove your innocence to an AI judge or face execution.</i></p>
                                <div className='mt-4'>
                                    <h6>Overview</h6>
                                    <p>{ data.plot }</p>
                                </div>
                                <div className="d-flex gap-5 mt-3">
                                    <div>
                                        <h6 className='border-bottom mb-0'>{data.director}</h6>
                                        <small>Director</small>
                                    </div>
                                    <div>
                                        <h6 className='border-bottom mb-0'>{data.writer}</h6>
                                        <small>Writer</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </>
    )
}

export default Movie
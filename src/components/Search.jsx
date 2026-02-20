import { useContext, useState, useEffect } from 'react'
import axios from 'axios'
import {SearchContext} from '../Context/SearchContext'

function Search() {
    const {query, setQuery} = useContext(SearchContext);
    const [search, setSearch] = useState('');
    const handleSearchForm = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.get('https://fooapi.com/api/movies');
            const res = response.data.data;
            
            if (res) {
                res.forEach(v => {
                    if (v.title === search) {
                        setQuery(v);
                    } else {
                        console.error('Movie does not found');
                    }
                });
            }
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        if (!search) {
            setQuery(null);
        }
    },[search, setQuery]);

    return (
        <form onSubmit={handleSearchForm} className="d-flex" role="search">
            <input className="form-control me-2" value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn btn-outline-success" type="submit">Search</button>
        </form>
    )
}

export default Search

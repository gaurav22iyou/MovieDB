import React, { useState } from 'react'
import './Navbar.css'
import { NavLink, useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
const Navbar = () => {

    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    // console.log(query)

    const handleSearch = (e) => {
        if (e.key === 'Enter' && query.trim()) {
            navigate(`/search/${query}`);
            setQuery('');
        }
    }

    return (
        <div className='navbar'>


            <div className="navpart1">
                <h4>MovieDB</h4>
            </div>

            <div className="navpart2">
                <NavLink to={'/'} className={({ isActive }) => (isActive ? 'active-link' : '')} >Popular</NavLink>
                <NavLink to={'/top-rated'} className={({ isActive }) => (isActive ? 'active-link' : '')}>Top-Rated</NavLink>
                <NavLink to={'/upcoming'}className={({ isActive }) => (isActive ? 'active-link' : '')}>Upcoming</NavLink>
                <span><input
                    type="search"
                    name="Search bar"
                    id=""
                    placeholder='Type Here '
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearch}
                    className='inputSearch' />&nbsp;
                    {/* <button style={{ backgroundColor: "transparent", color: "white", border: "none" }}><CiSearch size={35} style={{ paddingTop: "15px" }} /></button> */}
                    
                    </span>
            </div>

        </div>
    )
}

export default Navbar
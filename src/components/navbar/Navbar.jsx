import React, { useState } from 'react';
import './Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
    const [query, setQuery] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e.key === 'Enter' && query.trim()) {
            navigate(`/search/${query}`);
            setQuery('');
            setMenuOpen(false);
        }
    };

    return (
        <div className='navbar'>
            <div className="navpart1">
                <h4>MovieDB</h4>
            </div>

            <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <IoClose size={30} /> : <GiHamburgerMenu size={30} />}
            </div>

            <div className={`navpart2 ${menuOpen ? 'open' : ''}`}>
                <NavLink to='/' onClick={() => setMenuOpen(false)} className={({ isActive }) => (isActive ? 'active-link' : '')}>Popular</NavLink>
                <NavLink to='/top-rated' onClick={() => setMenuOpen(false)} className={({ isActive }) => (isActive ? 'active-link' : '')}>Top-Rated</NavLink>
                <NavLink to='/upcoming' onClick={() => setMenuOpen(false)} className={({ isActive }) => (isActive ? 'active-link' : '')}>Upcoming</NavLink>
                <input
                    type="search"
                    placeholder='Type Here'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearch}
                    className='inputSearch'
                />
            </div>
        </div>
    );
};

export default Navbar;

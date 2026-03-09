import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => {
    const [isNavVisible, setIsNavVisible] = useState(false);

    const toggleNav = () => {
        setIsNavVisible(!isNavVisible);
    };

    return (
        <header className="primary-header flex">
            <div>
                <img src="/assets/shared/logo.svg" alt="space tourism logo" className="logo" />
            </div>
            <button
                className="mobile-nav-toggle"
                aria-controls="primary-navigation"
                aria-expanded={isNavVisible}
                onClick={toggleNav}
            >
                <span className="sr-only">Menu</span>
            </button>
            <nav>
                <ul
                    id="primary-navigation"
                    data-visible={isNavVisible}
                    className="primary-navigation underline-indicators flex"
                >
                    <li>
                        <NavLink to="/" onClick={() => setIsNavVisible(false)} className={({ isActive }) => isActive ? 'ff-sans-cond uppercase text-white letter-spacing-2 active' : 'ff-sans-cond uppercase text-white letter-spacing-2'}>
                            <span aria-hidden="true">00</span>Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/destination" onClick={() => setIsNavVisible(false)} className={({ isActive }) => isActive ? 'ff-sans-cond uppercase text-white letter-spacing-2 active' : 'ff-sans-cond uppercase text-white letter-spacing-2'}>
                            <span aria-hidden="true">01</span>Destination
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/crew" onClick={() => setIsNavVisible(false)} className={({ isActive }) => isActive ? 'ff-sans-cond uppercase text-white letter-spacing-2 active' : 'ff-sans-cond uppercase text-white letter-spacing-2'}>
                            <span aria-hidden="true">02</span>Crew
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/technology" onClick={() => setIsNavVisible(false)} className={({ isActive }) => isActive ? 'ff-sans-cond uppercase text-white letter-spacing-2 active' : 'ff-sans-cond uppercase text-white letter-spacing-2'}>
                            <span aria-hidden="true">03</span>Technology
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

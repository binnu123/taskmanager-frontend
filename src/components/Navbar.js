import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { setToken } from '../api/api';

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const logout = () => {
        setToken(null);
        navigate('/login');
    };

    return (
        <div className="app-container" style={{ marginTop: 12 }}>
            <nav className="navbar">
                <Link to="/" className="brand">⚡ TaskManager</Link>

                <div className="actions">
                    {token ? (
                        <>
                            <Link className="kicker muted" to="/projects">Projects</Link>
                            <button className="btn small" onClick={logout}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link className="kicker muted" to="/login">Login</Link>
                            <Link className="kicker muted" to="/signup">Sign up</Link>
                        </>
                    )}
                </div>
            </nav>
        </div>
    );
}

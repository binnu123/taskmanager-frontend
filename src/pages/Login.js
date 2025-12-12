import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { setToken } from '../api/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setErr('');
        setLoading(true);
        try {
            const data = await api.login(email.trim(), password);
            setToken(data.token);
            navigate('/projects');
        } catch (error) {
            console.error(error);
            setErr(error?.response?.data?.error || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const demo = async () => {
        // optional convenience: create a demo user or login known user
        setEmail('test@local');
        setPassword('pass123');
    };

    return (
        <div className="app-container center-box">
            <div className="login-wrap card">
                <div className="h1">Welcome back</div>
                <div className="sub">Sign in to access your projects and tasks</div>

                <form className="form" onSubmit={submit}>
                    <input
                        className="input"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        required
                    />
                    <input
                        className="input"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        required
                    />

                    {err && <div style={{ color: '#ffb4b4', marginTop: 6 }}>{err}</div>}

                    <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                        <button className="btn" type="submit" disabled={loading}>
                            {loading ? 'Loading...' : 'Sign in'}
                        </button>

                        <button type="button" className="btn ghost" onClick={demo}>Use demo</button>

                        <Link to="/signup" style={{ alignSelf: 'center', marginLeft: 'auto' }} className="kicker muted">Create account</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

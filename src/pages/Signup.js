import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setToken } from '../api/api';

export default function Signup() {
    const [name, setName] = useState('');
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
            await api.signup(email.trim(), password, name || 'User');
            const data = await api.login(email.trim(), password);
            setToken(data.token);
            navigate('/projects');
        } catch (error) {
            console.error(error);
            setErr(error?.response?.data?.error || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app-container center-box">
            <div className="login-wrap card">
                <div className="h1">Create account</div>
                <div className="sub">Start managing your projects in seconds</div>

                <form className="form" onSubmit={submit}>
                    <input className="input" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
                    <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
                    <input className="input" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} type="password" required />

                    {err && <div style={{ color: '#ffb4b4' }}>{err}</div>}

                    <div style={{ display: 'flex', gap: 10 }}>
                        <button className="btn" type="submit" disabled={loading}>
                            {loading ? 'Creating...' : 'Sign up'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

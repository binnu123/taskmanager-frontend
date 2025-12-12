import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const load = async () => {
        setLoading(true);
        try {
            const data = await api.getProjects();
            setProjects(data);
        } catch (e) {
            console.error(e);
            alert('Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { load(); }, []);

    const create = async () => {
        if (!title.trim()) return;
        try {
            const created = await api.createProject(title.trim(), desc.trim());
            setProjects(prev => [created, ...prev]);
            setTitle(''); setDesc('');
        } catch (e) {
            console.error(e);
            alert('Failed to create project');
        }
    };

    const openProject = (p) => {
        navigate(`/projects/${p.id}`, { state: { project: p } });
    };

    return (
        <div className="app-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                    <h2 style={{ margin: 0 }}>Projects</h2>
                    <div className="kicker muted">Your active projects</div>
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input className="input" placeholder="New project title" value={title} onChange={e => setTitle(e.target.value)} />
                    <input className="input" placeholder="Description (optional)" value={desc} onChange={e => setDesc(e.target.value)} />
                    <button className="btn" onClick={create}>Create</button>
                </div>
            </div>

            <div className="projects-grid" style={{ marginTop: 18 }}>
                {projects.length === 0 && !loading ? (
                    <div className="card center" style={{ padding: 30 }}>No projects yet — create one to get started.</div>
                ) : (
                    projects.map(p => (
                        <div key={p.id} className="project-card" onClick={() => openProject(p)}>
                            <div className="project-title">{p.title}</div>
                            <div className="project-desc">{p.description}</div>
                            <div className="kicker muted">Owner: {p.owner_id}</div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

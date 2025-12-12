import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import api from '../api/api';

export default function ProjectDetail() {
    const { id } = useParams();
    const location = useLocation();
    const [project, setProject] = useState(location.state?.project || null);
    const [tasks, setTasks] = useState([]);
    const [tTitle, setTTitle] = useState('');
    const [tDesc, setTDesc] = useState('');
    const [loading, setLoading] = useState(false);

    const loadProject = async () => {
        if (project) return;
        // fallback: fetch all projects and find the one we need
        try {
            const list = await api.getProjects();
            const found = list.find(p => String(p.id) === String(id));
            setProject(found || { id });
        } catch (e) {
            console.error(e);
        }
    };

    const loadTasks = async () => {
        setLoading(true);
        try {
            const list = await api.getTasks(id);
            setTasks(list);
        } catch (e) {
            console.error(e);
            alert('Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProject();
        loadTasks();
        // eslint-disable-next-line
    }, [id]);

    const createTask = async () => {
        if (!tTitle.trim()) return;
        try {
            const created = await api.createTask(id, tTitle.trim(), tDesc.trim());
            setTasks(prev => [created, ...prev]);
            setTTitle(''); setTDesc('');
        } catch (e) {
            console.error(e);
            alert('Failed to create task');
        }
    };

    return (
        <div className="app-container">
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <div>
                        <h3 style={{ margin: 0 }}>{project?.title ?? `Project #${id}`}</h3>
                        <div className="kicker muted">{project?.description}</div>
                    </div>
                </div>

                <div style={{ marginTop: 12 }}>
                    <div className="row-inline">
                        <input className="input" placeholder="Task title" value={tTitle} onChange={e => setTTitle(e.target.value)} />
                        <input className="input" placeholder="Task description" value={tDesc} onChange={e => setTDesc(e.target.value)} />
                        <button className="btn" onClick={createTask}>Add Task</button>
                    </div>

                    <div style={{ marginTop: 12 }}>
                        {loading && <div className="kicker muted">Loading tasks...</div>}
                        {tasks.length === 0 && !loading && <div className="kicker muted center">No tasks yet</div>}

                        <div style={{ marginTop: 12 }}>
                            {tasks.map(t => (
                                <div key={t.id} className="task-row" style={{ marginBottom: 10 }}>
                                    <div>
                                        <div style={{ fontWeight: 700 }}>{t.title}</div>
                                        <div className="muted">{t.description}</div>
                                    </div>
                                    <div className="badge muted">{t.status}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

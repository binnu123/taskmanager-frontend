import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL; // change if needed
console.log('BASE URL ----------', BASE);


const api = axios.create({
    baseURL: BASE,
    timeout: 10000,
});

export function setToken(token) {
    if (token) {
        localStorage.setItem('token', token);
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        localStorage.removeItem('token');
        delete api.defaults.headers.common.Authorization;
    }
}

// initialize token from localStorage on load
const token = localStorage.getItem('token');
if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;

export default {
    // Auth
    signup: (email, password, name) => api.post('/api/auth/signup', { email, password, name }).then(r => r.data),
    login: (email, password) => api.post('/api/auth/login', { email, password }).then(r => r.data),

    // Projects
    getProjects: () => api.get('/api/projects').then(r => r.data),
    createProject: (title, description) => api.post('/api/projects', { title, description }).then(r => r.data),

    // Tasks
    getTasks: (projectId) => api.get(`/api/tasks/project/${projectId}`).then(r => r.data),
    createTask: (projectId, title, description) => api.post(`/api/tasks/${projectId}`, { title, description }).then(r => r.data),
};

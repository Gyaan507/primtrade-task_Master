import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Dashboard() {

    const userName = localStorage.getItem('name') || 'User';
    const userRole = localStorage.getItem('role') || 'user';
    const isAdmin = userRole === 'admin';

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('pending');
    
    const [editingTask, setEditingTask] = useState(null);
    const [editForm, setEditForm] = useState({ title: '', description: '', status: '' });
    const [allUsers, setAllUsers] = useState([]);
    const [message, setMessage] = useState({ type: '', text: '' });
    const navigate = useNavigate();

    useEffect(() => { fetchTasks(); }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get('/tasks');
            setTasks(data.data);
        } catch (err) {
            if (err.response?.status === 401) handleLogout();
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/tasks', { title, description, status });
            setTasks([data.data, ...tasks]);
            setTitle(''); setDescription(''); setStatus('pending');
            showMessage('success', 'Task created successfully!');
        } catch (err) { showMessage('error', err.response?.data?.message || 'Failed to create task.'); }
    };

    const startEditing = (task) => {
        setEditingTask(task._id);
        setEditForm({ title: task.title, description: task.description, status: task.status });
    };

    const handleUpdateTask = async (id) => {
        try {
            const { data } = await API.put(`/tasks/${id}`, editForm);
            setTasks(tasks.map(t => (t._id === id ? data.data : t)));
            setEditingTask(null);
            showMessage('success', 'Task updated successfully!');
        } catch (err) { showMessage('error', 'Failed to update task.'); }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;
        try {
            await API.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
            showMessage('success', 'Task deleted!');
        } catch (err) { showMessage('error', 'Failed to delete task.'); }
    };

    const fetchAllUsers = async () => {
        try {
            const { data } = await API.get('/auth/users');
            setAllUsers(data.data);
            showMessage('success', 'Admin: Users fetched!');
        } catch (err) { showMessage('error', 'Not authorized.'); }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const getStatusClass = (taskStatus) => {
        if (taskStatus === 'completed') return 'status-completed';
        if (taskStatus === 'in-progress') return 'status-in-progress';
        return 'status-pending';
    };

    return (
        <div style={{ minHeight: '100vh' }}>
    
            <nav className="navbar">
                <h1>✓ TaskMaster Pro</h1>
                <div className="user-controls">
                    <span className="user-greeting">Welcome, {userName}</span>
                    <span className="role-badge">{userRole}</span>
                    <button onClick={handleLogout} className="btn btn-logout">Logout</button>
                </div>
            </nav>

          
            <div className="dashboard-layout">
                
            
                <aside>
                    <div className="panel">
                        <h2 className="panel-title">Create New Task</h2>
                        <form onSubmit={handleAddTask} className="form-group">
                            <input type="text" className="form-input" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                            <textarea className="form-input" placeholder="Task Description" rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required />
                            <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                            <button type="submit" className="btn btn-primary">Create Task</button>
                        </form>
                    </div>

                    {isAdmin && (
                        <div className="panel" style={{ background: '#0f172a', color: 'white', borderColor: '#0f172a' }}>
                            <h2 className="panel-title" style={{ color: 'white', borderColor: '#334155' }}>🛡️ Admin Panel</h2>
                            <button onClick={fetchAllUsers} className="btn btn-primary" style={{ marginBottom: '1rem' }}>View All Users</button>
                            {allUsers.length > 0 && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {allUsers.map(user => (
                                        <div key={user._id} style={{ background: '#1e293b', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem' }}>
                                            <strong>{user.name}</strong> <br/>
                                            <span style={{ color: '#94a3b8' }}>{user.email}</span> • <span className="role-badge">{user.role}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </aside>

              
                <main>
                    {message.text && (
                        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="task-grid">
                        {tasks.length === 0 ? (
                            <div className="panel" style={{ textAlign: 'center', color: '#64748b' }}>No tasks found. Create one to get started!</div>
                        ) : (
                            tasks.map((task) => (
                                <div key={task._id} className="task-card">
                                    
                                    
                                    {editingTask === task._id ? (
                                        <div className="edit-mode">
                                            <input className="form-input" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} />
                                            <textarea className="form-input" rows="2" value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} />
                                            <select className="form-select" value={editForm.status} onChange={e => setEditForm({...editForm, status: e.target.value})}>
                                                <option value="pending">Pending</option>
                                                <option value="in-progress">In Progress</option>
                                                <option value="completed">Completed</option>
                                            </select>
                                            <div className="edit-actions">
                                                <button onClick={() => handleUpdateTask(task._id)} className="btn btn-sm btn-primary">Save Changes</button>
                                                <button onClick={() => setEditingTask(null)} className="btn btn-sm btn-logout">Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        /* NORMAL VIEW */
                                        <>
                                            <div className="task-info">
                                                <h3>
                                                    {task.title} 
                                                    <span className={`status ${getStatusClass(task.status)}`}>
                                                        {task.status.replace('-', ' ')}
                                                    </span>
                                                </h3>
                                                <p className="task-desc">{task.description}</p>
                                            </div>
                                            <div className="task-actions">
                                                <button onClick={() => startEditing(task)} className="btn btn-sm btn-edit">Edit</button>
                                                <button onClick={() => handleDeleteTask(task._id)} className="btn btn-sm btn-danger">Delete</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
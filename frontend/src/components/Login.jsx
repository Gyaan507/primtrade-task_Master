import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const { data } = await API.post('/auth/login', { email, password });
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.user.role); 
            localStorage.setItem('name', data.user.name); 
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Try again.');
        }
    };

    return (
        <div className="auth-card">
            <h2>Welcome Back</h2>
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="form-group">
                <input 
                    type="email" 
                    className="form-input"
                    placeholder="Email Address" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                />
                <input 
                    type="password" 
                    className="form-input"
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                />
                <button type="submit" className="btn-primary">Sign In</button>
            </form>
            
            <div className="auth-footer">
                Don't have an account? <Link to="/register">Create one</Link>
            </div>
        </div>
    );
}
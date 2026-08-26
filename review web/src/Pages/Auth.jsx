import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Auth({ isSignUp }) {
  const { signUp, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    age: '',
    gender: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (isSignUp) {
      signUp(form.email, form.password, form.username, form.age, form.gender);
      navigate('/');
      return;
    }

    if (login(form.email, form.password)) {
      navigate('/');
    } else {
      setError('Invalid email or password.');
    }
  }

  return (
    <>
      {isSignUp ? (
        <div className="signup-form">
          <h1>Sign Up</h1>
          <form onSubmit={handleSubmit}>
            <p>Username</p>
            <input name="username" type="text" placeholder="Username" value={form.username} onChange={handleChange} required />
            <p>Age</p>
            <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
            <p>Gender</p>
            <input name="gender" type="text" placeholder="Gender" value={form.gender} onChange={handleChange} required />
            <p>Email</p>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <p>Password</p>
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <button type="submit">Sign Up</button>
          </form>
        </div>
      ) : (
        /* Rendered when isSignUp is false */
        <div className="login-form">
          <h1>Login</h1>
          <form onSubmit={handleSubmit}>
            <p>Email</p>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <p>Password</p>
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
            <button type="submit">Login</button>
          </form>
          {error && <p role="alert">{error}</p>}
        </div>
      )}
    </>
  );
}

export default Auth;
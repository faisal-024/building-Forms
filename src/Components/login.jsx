import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css'
import { Link } from 'react-router-dom'
import axios from 'axios';
import { useDispatch } from "react-redux"
import { setUser  } from '../store';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleReset() {
    setEmail('');
    setPassword('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password) {
      alert('Please fill all fields');
      return;
    }

    axios
      .post("http://localhost:3000/api/login", { email, password })
      .then((response) => {
        dispatch (setUser({email, token: response.data.token}))
        navigate('/admin');
      })
      .catch((error) => {
        console.log(error)
        alert('invalid login!')
      })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="control">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
      </div>

      <p className='signup-text'>
        don't have an account?{''}
        <Link to="/signup">Create one</Link>
      </p>

      <p className="form-action">
        <button
          type="button"
          onClick={handleReset}
          className="button button-flat"
        >
          Reset
        </button>

        <button type="submit" className="button">
          Login
        </button>
      </p>
    </form>
  );
}

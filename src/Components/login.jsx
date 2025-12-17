import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import './App.css'
import { Link } from 'react-router-dom'
import axios from 'axios';
import { useDispatch, useSelector } from "react-redux"
import { setUser } from '../store';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);

  React.useEffect(() => {
    if (user.isLoggedIn || user.isLoggedIn === true) {
      navigate('/admin');
    }
  }, [navigate, user.isLoggedIn])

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
        dispatch(setUser({ email, token: response.data.token }))
        navigate('/admin');
      })
      .catch((error) => {
        console.log(error)
        alert('invalid login!')
      })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className='login-text'>Login</h2>

      <div className="control-row">
        <div className="control">
          <label className='login-text'>Email</label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="control">
          <label className='login-text'>Password</label>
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
        <Link to="/signup">Sign Up</Link>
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

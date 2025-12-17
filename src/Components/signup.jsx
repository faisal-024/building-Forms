import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css'
import { Link } from 'react-router-dom'
import Axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../store';
import React from 'react';


export default function Signup() {

    const [name, setname] = useState('');
    const [role, setrole] = useState('');
    const [email, setEmail] = useState('');
    const [password, setpassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.user);

    React.useEffect(() => {
        if (user.isLoggedIn || user.isLoggedIn === true) {
            navigate('/admin');
        }
    }, [navigate, user.isLoggedIn])

    function handleSubmit(event) {
        event.preventDefault();
        if (!name || !role || !email || !password) {
            alert('Please fill all fields');
            return;
        }

        Axios.post('http://localhost:3000/api/signup', {
            name, email, password, role
        })
            .then((response) => {
                console.log(response);
                dispatch(setUser({ name, email, role, token: response.data.token }))
                navigate('/admin');
            })
            .catch((error) => {
                console.log(error);
                alert('signup failed!')
            })
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2 className='login-text'>Signup</h2>

            <div className="control">
                <label htmlFor="Name" className='login-text'>First Name</label>
                <input id="Name" type="firstName" name="Name" onChange={(event) => setname(event.target.value)} required />
            </div>

            <div className="control">
                <label htmlFor="email" className='login-text'>Email</label>
                <input id="email" type="email" name="email" required onChange={(event) => setEmail(event.target.value)} />
            </div>

            <div className="control-row">
                <div className="control">
                    <label htmlFor="password" className='login-text'>Password</label>
                    <input id="password" type="password" name="password" onChange={(event) => setpassword(event.target.value)} required minLength={8} />
                </div>
            </div>
            <div className="control">
                <label htmlFor="role" className='login-text'>role</label>
                <input id="role" type="text" name="role" onChange={(event) => setrole(event.target.value)} required />
            </div>

            <p className='signup-text'>
                Aleardy have an account?
                <Link to="/login">Login</Link>
            </p>
            <p>
                <button type="submit" className="button">
                    Sign Up
                </button>

            </p>
        </form>
    );
}

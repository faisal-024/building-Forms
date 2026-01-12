import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../redux/slices/userSlice';
import { RootState } from '../redux/store';
import { AppDispatch } from "../redux/store";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./app.css"




interface SignupResponse {
  token: string;
}

const Signup = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.user);


  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  useEffect(() => {
    if (user.isLoggedIn) {
      navigate('/admin');
    }
  }, [user.isLoggedIn, navigate]);


   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!name || !email || !password || !role) {
    toast.error('Please fill all fields');
    return;
  }
   if (!gmailRegex.test(email)) {
    toast.error('Enter a valid Gmail address like example@gmail.com');
    return;
  }

  try {
    const res = await axios.post<SignupResponse>(
      'http://localhost:3000/api/signup',
      {name, email, password, role}
    );
    
    dispatch(
      setUser({name, email, role, token: res.data.token,})
   );
    toast.success('Signup Successful');
    navigate('/admin');
  } catch (error) {
    toast.error('Email already Exist');
    console.error(error);
  }
};


  return (
    <form onSubmit={handleSubmit}>
      <h2 className="login-text">Signup</h2>

      <div className="control">
        <label>Name</label>
        <input
          type="text"
          value={name}
          placeholder='name'
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>

      <div className="control">
        <label>Email</label>
        <input
          type="email"
          value={email}
          placeholder='example@gmail.com'
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="control">
        <label>Password</label>
        <input
          type="password"
          value={password}
          placeholder='at least 8 character'
          onChange={(event) => setPassword(event.target.value)}
          required
          minLength={8}
        />
      </div>

     <div className="Signup-dropdown">
  <label>Role</label>
  <select
    value={role}
    onChange={(event) => setRole(event.target.value)}
    required
  >
    <option value="" disabled hidden>
      Select role
    </option>
    <option value="student">Student</option>
    <option value="admin">Admin</option>
  </select>
</div>



      <p className="signup-text">
        Already have an account?
        <Link to="/login">Login</Link>
      </p>

      <p className="form-action">
        <button className="button" type="submit">
          Sign Up
        </button>
      </p>
    </form>

  );
};

export default Signup;

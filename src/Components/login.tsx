import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../redux/slices/userSlice';
import type { RootState, AppDispatch } from '../redux/store';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface LoginResponse {
  token: string;
}

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (user.isLoggedIn) {
      navigate('/admin');
    }
  }, [user.isLoggedIn, navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email || !password) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      const res = await axios.post<LoginResponse>(
        'http://localhost:3000/api/login',
        { email, password }
      );

      dispatch(setUser({ email, token: res.data.token }));

      toast.success('Login successful');
      navigate('/admin');
    } catch (error: any) {
      if (!error.response) {
        toast.error('Cannot connect to server');
        return;
      }

      if (error.response.status === 400) {
        const msg = error.response.data.message;

        if (msg === 'Invalid email') {
          toast.error('The email you entered does not exist');
        } else if (msg === 'Invalid password') {
          toast.error('The password you entered is incorrect');
        } 
      } else {
        toast.error('Something went wrong. Try again later');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="login-text">Login</h2>

      <div className="control">
        <label>Email</label>
        <input
          type="email"
          value={email}
          placeholder="name"
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="control">
        <label>Password</label>
        <input
          type="password"
          value={password}
          placeholder="password"
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      <p className="signup-text">
        Don’t have an account? <Link to="/signup">Sign Up</Link>
      </p>

      <button className="button" type="submit">
        Login
      </button>
    </form>
  );
};

export default Login;

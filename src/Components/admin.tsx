import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearUser } from '../redux/slices/userSlice';
import type { AppDispatch } from '../redux/store';

const Admin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = (): void => {
    dispatch(clearUser());
    navigate('/login');
  };

  return (
    <div>
      <h1 className="admin-text">HELLO</h1>
      <p className="admin">
        <button className="admin-button" onClick={handleLogout}>
          Logout
        </button>
      </p>
    </div>
  );
};

export default Admin;

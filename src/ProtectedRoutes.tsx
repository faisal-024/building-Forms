import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import type { RootState } from './redux/store'; 
import { JSX } from 'react';

interface Props {
  children: JSX.Element;
}

const ProtectedRoute = ({ children }: Props) => {
  const user = useSelector((state: RootState) => state.user);

  if (!user.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;

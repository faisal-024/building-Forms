import { Routes, Route, useLocation } from 'react-router-dom';
import Login from './Components/login';
import Signup from './Components/signup';
import Admin from './Components/admin';
import Header from './Components/header';
import Error from './Components/Error';
import ProtectedRoute from './ProtectedRoutes';
import "./Components/app.css";

const App: React.FC = () => {
  const location = useLocation();
  const showHeader = ['/login', '/signup'].includes(location.pathname);

  return (
    <>
      {showHeader && <Header />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>}/>

        <Route path="*" element={<Error />} />
      </Routes>
    </>
  );
};

export default App;

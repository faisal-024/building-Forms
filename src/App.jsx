import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Login from "./Components/login";
import Signup from "./Components/signup";
import Admin from "./Components/admin";
import Header from "./Components/header"
import ProtectedRoute from "./ProtectedRoutes";

function App() {
    const location = useLocation();

    const hideHeader = location.pathname === "/admin";
  return (
    <>
    {!hideHeader && <Header />}
    <Routes>
        <Route path="/*" element={<Navigate to="/login" replace /> } />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/admin" element={<ProtectedRoute> <Admin /></ProtectedRoute>}/>
    </Routes>
    </>
  );
}

export default App;

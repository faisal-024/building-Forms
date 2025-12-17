import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Login from "./Components/login";
import Signup from "./Components/signup";
import Admin from "./Components/admin";
import Header from "./Components/header";
import ProtectedRoute from "./ProtectedRoutes";
import Error from "./Components/Error";

function App() {
  const location = useLocation();

  const showHeader = location.pathname === "/login" || location.pathname ==="/signup"


  return (
    <>
      {showHeader && <Header />}

      <Routes>
        <Route path="*" element={<Error />} />
        <Route path="/login" element={ <Login /> } />
        <Route path="/signup" element={ <Signup /> } />
        <Route path="/admin" element={ <ProtectedRoute> <Admin /></ProtectedRoute>}
        />
      </Routes>
    </>
  );
}

export default App;

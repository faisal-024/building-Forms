import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";


export default function ProtectedRoute({ children }) {
    const user = useSelector((state) => state.user);

    if (user.isLoggedIn === undefined) {
        console.log(user)
        return null;
    }

    if (!user.isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    return children;
}
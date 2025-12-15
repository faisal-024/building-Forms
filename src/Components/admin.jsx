import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../store"; 
import { useNavigate } from "react-router-dom"

export default function Admin() {
    const userInfo = useSelector ((state) => state.user)
    const navigate = useNavigate();
    const dispatch =useDispatch()

 useEffect(() => {
     if (!userInfo.isLoggedIn) {

    navigate('/login');
  }
 }, [userInfo.isLoggedIn, navigate])
    function handlelogout() {
        dispatch(clearUser());
        navigate("/login")
    }
    return (
        <div>
            <h1 className="admin-text">
                HELLO
            </h1>
            <p className="admin">
                <button className="admin-button" onClick={handlelogout} >
                    Lougout
                </button>
            </p>
        </div>
    )
}

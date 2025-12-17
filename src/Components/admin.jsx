import { useDispatch } from "react-redux";
import { clearUser } from "../store"; 
import { useNavigate } from "react-router-dom"

export default function Admin() {
  
    const navigate = useNavigate();
    const dispatch =useDispatch()


    function handlelogout() {
        dispatch(clearUser());
        navigate("/login")
    }

    console.log("admin")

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

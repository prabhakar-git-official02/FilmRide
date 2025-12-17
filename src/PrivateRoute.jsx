import { Navigate } from "react-router-dom";

function PrivateRoute({children}){
    
    const token  = localStorage.getItem('googleToken');

    if(!token){
        return <Navigate to="/login" replace/>
    } 
    return children
}

export default PrivateRoute
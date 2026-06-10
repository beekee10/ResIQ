import { Routes,Route} from "react-router-dom";
import Login from './features/auth/pages/login.jsx';
import Register from "./features/auth/pages/register.jsx";

const AppRouter = ()=>{
    return(
        <Routes>
            <Route path="/login" element={ <Login/> }  />
            <Route path="/register" element={ <Register/> } />

        </Routes>
    )
}

export default AppRouter;

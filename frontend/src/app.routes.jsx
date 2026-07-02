import { Routes,Route} from "react-router-dom";
import Login from './features/auth/pages/login.jsx';
import Register from "./features/auth/pages/register.jsx";
import Home from "./features/auth/pages/Home.jsx";

const AppRouter = ()=>{
    return(
        <Routes >
            <Route path="/login" element={ <Login/> }  />
            <Route path="/register" element={ <Register/> } />
            <Route path="/Home" element={<Home/>} />
        </Routes>
    )
}

export default AppRouter;

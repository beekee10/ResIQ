import { Routes,Route} from "react-router-dom";
import Login from './features/auth/pages/Login.jsx';
import Register from "./features/auth/pages/Register.jsx";
import Home from "./features/auth/pages/Home.jsx";
import Protected from "./features/auth/components/protected.jsx";

const AppRouter = ()=>{
    return(
        <Routes >
            <Route path="/login" element={ <Login/> }  />
            <Route path="/register" element={ <Register/> } />
            <Route path="/home" element={<Protected><Home/></Protected>} />
        </Routes>
    )
}

export default AppRouter;

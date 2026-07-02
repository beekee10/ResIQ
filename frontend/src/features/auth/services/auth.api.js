import axios from 'axios';

export async function  regitser({username, email, pasword}) {
    try{
        const response = await axios.post("http://localhost:3000/api/auth/register",{
            username,
            email,
            pasword,
        },{
            withCredentials:true
        })
        return response.data;

    }catch(error){
        console.log(error)
    }
}

export async function login({email, password}) {
    try{   
        const response = await axios.post("http://localhost:3000/api/auth/login",{
            email,password
        },{
            withCredentials:true
        })
        return response.data;

    }catch(error){
        console.log(error);
    }
}

export async function logout() {
    try{   
        const response = await axios.get("http://localhost:3000/api/auth/logout",{
            withCredentials:true
        })
        return response.data;

    }catch(error){
        console.log(error);
    }
}

export async function getProfile() {
    try{   
        const response = await axios.get("http://localhost:3000/api/auth/profile",{
            withCredentials:true
        })
        return response.data;

    }catch(error){
        console.log(error);
    }
}


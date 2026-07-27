import { toast } from "@/components/ui/toast";
import { getProfileApi, loginApi, logoutApi, registerApi, type User } from "@/services/AuthService"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type AuthContextType = {
    user: User | null;
    registerUser: (email: string, password: string,name:string,phone:string) => Promise<void>;
    loginUser: (email: string, password: string) => Promise<void>;
    logoutUser: () => Promise<void>;
    getProfileUser: () => Promise<void>;
    isLoggedIn: ()=> boolean;
}
type props = {
    children: ReactNode;
}
const authContext = createContext<AuthContextType | null>(null);

export const AuthProvider= ({children}:props) =>{
    const navigate = useNavigate();
    const [user,setUser] = useState<User | null>(null);
    const [loading,setLoading] = useState<boolean>(false);

    const register = async (email:string, password:string, name:string, phone:string) => {
        setLoading(true);
        try{
            const res = await registerApi(email,password,name,phone);
            if(res){
                setUser(res.data.user);
                navigate("/");
                toast.add({type:"success",title:"Registration Successful",description:res.data.message})
            }
        }catch(error){
            toast.add({type:"error",title:"Registration Failed",description:error.message})
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    const login = async (email:string, password:string) => {
        setLoading(true);
        try{
            const res = await loginApi(email,password);
            if(res){
                setUser(res.data.user);
                navigate("/");
                toast.add({type:"success",title:"Login Successful",description:res.data.message})
            }
        }catch(error){
            toast.add({type:"error",title:"Login Failed",description:error.message})
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    const logout = async () => {
        setLoading(true);
        try{
            const res = await logoutApi();
            if(res){
                setUser(null);
                navigate("/login");
                toast.add({type:"success",title:"Logout Successful",description:res.data.message})
            }
        }catch(error){
            toast.add({type:"error",title:"Logout Failed",description:error.message})
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    const getProfile = async () => {
        setLoading(true);
        try{
            const res = await getProfileApi();
            if(res){
                setUser(res.data.user);
            }
        }catch(error){
            toast.add({type:"error",title:"Profile Load Failed",description:error.message})
            console.log(error);
        }finally{
            setLoading(false);
        }
    }
    const isLoggedIn = () => {
        return !!user;
    }
    useEffect(() => {
        getProfile();
    }, []);
    return(
        <authContext.Provider value={{user,loginUser:login,registerUser:register,logoutUser:logout,getProfileUser:getProfile,isLoggedIn}}>
            {children}
        </authContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(authContext);
    if(!context){
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
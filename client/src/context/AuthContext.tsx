import { toast } from "@/components/ui/toast";
import { getProfileApi, loginApi, logoutApi, registerApi, type User } from "@/services/AuthService";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

type AuthContextType = {
    user: User | null;
    loading: boolean;
    registerUser: (email: string, password: string, name: string, phone: string) => Promise<void>;
    loginUser: (email: string, password: string) => Promise<void>;
    logoutUser: () => Promise<void>;
    getProfileUser: () => Promise<void>;
    isLoggedIn: () => boolean;
};

type Props = {
    children: ReactNode;
};

const authContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: Props) => {
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    const registerUser = async (email: string, password: string, name: string, phone: string) => {
        setLoading(true);
        try {
            const res = await registerApi(email, password, name, phone);
            if (res && res.data) {
                if (res.data.user) {
                    setUser(res.data.user);
                }
                toast.add({ type: "success", title: "Registration Successful", description: res.data.message || "Account created successfully!" });
                navigate("/");
            }
        } catch (_error: any) {
            // Error toast is already displayed by ErrorHandler in AuthService
        } finally {
            setLoading(false);
        }
    };

    const loginUser = async (email: string, password: string) => {
        setLoading(true);
        try {
            const res = await loginApi(email, password);
            if (res && res.data) {
                if (res.data.user) {
                    setUser(res.data.user);
                }
                toast.add({ type: "success", title: "Login Successful", description: res.data.message || "Logged in successfully!" });
                navigate("/");
            }
        } catch (_error: any) {
            // Error toast is already displayed by ErrorHandler in AuthService
        } finally {
            setLoading(false);
        }
    };

    const logoutUser = async () => {
        setLoading(true);
        try {
            const res = await logoutApi();
            setUser(null);
            toast.add({ type: "success", title: "Logout Successful", description: res?.data?.message || "Logged out successfully" });
            navigate("/auth/login");
        } catch (_error: any) {
            // Error toast is already displayed by ErrorHandler in AuthService
        } finally {
            setLoading(false);
        }
    };

    const getProfileUser = async () => {
        setLoading(true);
        try {
            const res = await getProfileApi();
            if (res && res.data && res.data.user) {
                setUser(res.data.user);
            } else {
                setUser(null);
            }
        } catch (_error: any) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const isLoggedIn = () => {
        return !!user;
    };

    useEffect(() => {
        getProfileUser();
    }, []);

    return (
        <authContext.Provider
            value={{
                user,
                loading,
                loginUser,
                registerUser,
                logoutUser,
                getProfileUser,
                isLoggedIn,
            }}
        >
            {children}
        </authContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(authContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
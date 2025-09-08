import api from "@/lib/axios";
import {

  createContext,
  
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useEffect } from "react";
import { setStoredAccessToken } from "@/lib/authToken";

type AuthContextType = {
  accessToken: string | null;
  setAccessToken: (token: string) => void;
  user: { id: string; email: string; name: string } | null;
  setUser: (user: AuthContextType["user"]) => void;
};
const authContext = createContext<AuthContextType | undefined>(undefined);

export const  AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthContextType["user"] | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const logout = async () => {
    try {
      const res = await api.post("auth/logout");
      setAccessToken(null);
      setUser(null);
    } catch (err) {
      console.log("logout failed", err);
    }
  };
  const refreshAccessToken = async () => {
    try {

        const res = await api.post('auth/refresh')
        return res.data

    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(()=>{
    const loadAuth = async() =>{
        try{
            const {accessToken:newToken,user}= await refreshAccessToken()
            setAccessToken(newToken)
            setUser(user)
            setStoredAccessToken(newToken)
        }catch(err){
            console.log('failed to refresh',err.message)
        }
        
    };

    loadAuth()
  },[])


  useEffect(()=>{
    setStoredAccessToken(accessToken)
  },[accessToken])
  return (
    <authContext.Provider value={{ user, accessToken,setUser,setAccessToken, logout }}>
      {children}
    </authContext.Provider>
  );
};


export const  useAuth = () => {
    const context = useContext(authContext)
    return context
}

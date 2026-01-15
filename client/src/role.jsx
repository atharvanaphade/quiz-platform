
import React,{createContext,useContext,useState,useEffect} from "react";
const RoleContext=createContext(null);
export function RoleProvider({children}){
  const [role,setRole]=useState(()=>localStorage.getItem("quiz-role")||null);
  useEffect(()=>{if(role)localStorage.setItem("quiz-role",role);else localStorage.removeItem("quiz-role")},[role]);
  return <RoleContext.Provider value={{role,setRole}}>{children}</RoleContext.Provider>;
}
export function useRole(){
  const ctx=useContext(RoleContext);
  if(!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}

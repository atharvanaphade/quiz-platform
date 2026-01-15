
import React from "react";
import { RoleProvider,useRole } from "./role.jsx";
import RoleSelector from "./components/RoleSelector.jsx";
import QuizView from "./views/QuizView.jsx";
import QuizmasterView from "./views/QuizmasterView.jsx";
import BuzzerView from "./views/BuzzerView.jsx";

function AppInner(){
  const {role,setRole}=useRole();
  if(!role) return <RoleSelector onSelect={setRole}/>;
  return(
    <>
      <div className="header">
        <div style={{fontWeight:800}}>QUIZ NIGHT</div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <div style={{color:"#9fb4c8"}}>{role.toUpperCase()}</div>
          <button onClick={()=>setRole(null)}>Change Role</button>
        </div>
      </div>
      {role==="quizmaster" && (<><QuizView/><QuizmasterView/></>)}
      {role==="participant" && <QuizView/>}
      {role==="buzzer" && <BuzzerView/>}
    </>
  );
}
export default function App(){
  return(<RoleProvider><AppInner/></RoleProvider>);
}


import React from "react";
import { motion } from "framer-motion";
export default function RoleSelector({onSelect}){
  const roles=[
    {key:"quizmaster",label:"Quizmaster",subtitle:"Control the show",bg:"linear-gradient(135deg,#7c3aed,#a78bfa)"},
    {key:"participant",label:"Participant",subtitle:"View & answer",bg:"linear-gradient(135deg,#06b6d4,#0ea5a4)"},
    {key:"buzzer",label:"Buzzer",subtitle:"Press to buzz",bg:"linear-gradient(135deg,#ef4444,#fb7185)"}
  ];
  return(
    <div className="role-grid">
      {roles.map(r=>(
        <motion.button key={r.key} className="role-btn" style={{background:r.bg}}
          whileHover={{scale:1.05}} whileTap={{scale:0.95}} onClick={()=>onSelect(r.key)}>
          <div>{r.label}</div>
          <div style={{fontSize:13,opacity:.9}}>{r.subtitle}</div>
        </motion.button>
      ))}
    </div>
  );
}

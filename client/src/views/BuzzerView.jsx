
import { motion } from "framer-motion";
import { useQuiz } from "../store.js";
import { useEffect,useState } from "react";
export default function BuzzerView(){
  const { state, buzz, registerTeam } = useQuiz();
  const [team,setTeam]=useState("");
  useEffect(()=>{
    if(!team){
      const name=window.prompt("Enter your team name:");
      if(name){ setTeam(name); registerTeam(name); }
    }
  },[]);
  if(!state) return null;
  return(
    <div style={{textAlign:"center"}}>
      <motion.div className="buzzer" whileTap={{scale:.9}} onClick={()=>team && buzz(team)}>
        BUZZ
      </motion.div>
      {state.buzzer && <p style={{fontSize:16}}>Buzzed: {state.buzzer}</p>}
    </div>
  );
}

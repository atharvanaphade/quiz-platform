
import { motion } from "framer-motion";
import { useQuiz } from "../store.js";
export default function QuizmasterView(){
  const { update, resetBuzz } = useQuiz();
  return(
    <div style={{textAlign:"center",marginBottom:24}}>
      <motion.button whileTap={{scale:.95}} onClick={()=>update({showAnswer:true})}>Show Answer</motion.button>
      <motion.button whileTap={{scale:.95}} onClick={()=>update({showAnswer:false})}>Hide Answer</motion.button>
      <motion.button whileTap={{scale:.95}} onClick={()=>update({openCard:null,showAnswer:false})}>Close</motion.button>
      <motion.button whileTap={{scale:.95}} onClick={resetBuzz}>Reset Buzz</motion.button>
    </div>
  );
}

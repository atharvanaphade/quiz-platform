
import { useEffect, useState } from "react";
import { socket } from "./socket";
export function useQuiz(){
  const [state,setState]=useState(null);
  useEffect(()=>{socket.on("sync",setState);return()=>socket.off("sync")},[]);
  return{
    state,
    update:data=>socket.emit("update",data),
    buzz:team=>socket.emit("buzz",team),
    resetBuzz:()=>socket.emit("resetBuzz"),
    registerTeam:name=>socket.emit("registerTeam",name)
  };
}

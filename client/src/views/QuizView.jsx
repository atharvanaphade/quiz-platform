
import { motion,AnimatePresence } from "framer-motion";
import { useQuiz } from "../store.js";
import { useRole } from "../role.jsx";
import { useState } from "react";

export default function QuizView(){
  const { state, update } = useQuiz();
  const { role } = useRole();
  const [draftQ,setDraftQ]=useState("");
  const [draftA,setDraftA]=useState("");
  const [qImg,setQImg]=useState(null);
  const [aImg,setAImg]=useState(null);
  const [editTopic,setEditTopic]=useState("");

  if(!state || !Array.isArray(state.topics) || state.topics.length===0) return null;

  const points=[10,20,30,40,50];

  function openCard(topic,p){
    const key=topic+"_"+p;
    const existing=state.questions?.[key]||{question:"",answer:"",qImg:null,aImg:null};
    setDraftQ(existing.question);
    setDraftA(existing.answer);
    setQImg(existing.qImg||null);
    setAImg(existing.aImg||null);
    setEditTopic(topic);
    update({ openCard:{topic,points:p}, showAnswer:false });
  }

  function handleImageUpload(e,setter){
    const file=e.target.files?.[0];
    if(!file) return;
    const reader=new FileReader();
    reader.onload=()=>setter(reader.result);
    reader.readAsDataURL(file);
  }

  function saveQuestion(){
    const key=state.openCard.topic+"_"+state.openCard.points;
    const newQuestions={...(state.questions||{})};
    newQuestions[key]={question:draftQ,answer:draftA,qImg,aImg};
    update({questions:newQuestions});
  }

  function saveTopic(){
    const idx=state.topics.indexOf(state.openCard.topic);
    if(idx===-1) return;
    const newTopics=[...state.topics];
    newTopics[idx]=editTopic;
    update({ topics:newTopics, openCard:{...state.openCard, topic:editTopic} });
  }

  function closeModal(){ update({openCard:null}); }
  function toggleAnswer(){ update({showAnswer:!state.showAnswer}); }

  return(
    <>
      <div className="teamsTable">
        {(state.teams||[]).map(t=>(
          <div key={t.name} className={`teamCard ${t.buzzed?"teamBuzzed":""}`}>
            {t.name}{t.buzzed && <div>BUZZED</div>}
          </div>
        ))}
      </div>

      <div className="boardWrap">
        {/* Category Headers */}
        <div className="categoryRow">
          {state.topics.map(t=>(
            <div key={t} className="categoryCell">{t}</div>
          ))}
        </div>

        {/* Board Grid */}
        <div className="board">
          {points.map(p =>
            state.topics.map(topic => (
              <motion.div key={topic+p} className="card"
                whileHover={{scale:1.05}} whileTap={{scale:0.95}}
                onClick={()=>openCard(topic,p)}>
                {p}
              </motion.div>
            ))
          )}
        </div>
      </div>

      <AnimatePresence>
        {state.openCard && (
          <motion.div className="modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <motion.div className="modalContent" initial={{scale:.9}} animate={{scale:1}}>
              <div className="modalHeader">
                <div className="modalTitle">
                  {role==="quizmaster" ? (
                    <input className="topicInput" value={editTopic}
                      onChange={e=>setEditTopic(e.target.value)} onBlur={saveTopic}/>
                  ) : (
                    <span>{state.openCard.topic}</span>
                  )}
                  <span style={{marginLeft:8}}>- {state.openCard.points} pts</span>
                </div>
                <button className="closeBtn" onClick={closeModal}>✕</button>
              </div>

              {role==="quizmaster" ? (
                <>
                  <textarea placeholder="Enter question" value={draftQ} onChange={e=>setDraftQ(e.target.value)}/>
                  {qImg && <img src={qImg} className="imgPreview" />}
                  <input type="file" accept="image/*" onChange={e=>handleImageUpload(e,setQImg)}/>

                  <textarea placeholder="Enter answer" value={draftA} onChange={e=>setDraftA(e.target.value)}/>
                  {aImg && <img src={aImg} className="imgPreview" />}
                  <input type="file" accept="image/*" onChange={e=>handleImageUpload(e,setAImg)}/>

                  <div style={{display:"flex",gap:12,justifyContent:"flex-end"}}>
                    <button onClick={saveQuestion}>Save</button>
                    <button className="answerToggle" onClick={toggleAnswer}>
                      {state.showAnswer?"Hide Answer":"Show Answer"}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p>{state.questions?.[state.openCard.topic+"_"+state.openCard.points]?.question}</p>
                  {state.questions?.[state.openCard.topic+"_"+state.openCard.points]?.qImg && (
                    <img src={state.questions[state.openCard.topic+"_"+state.openCard.points].qImg} className="imgPreview"/>
                  )}
                  {state.showAnswer && (
                    <>
                      <p><b>{state.questions?.[state.openCard.topic+"_"+state.openCard.points]?.answer}</b></p>
                      {state.questions?.[state.openCard.topic+"_"+state.openCard.points]?.aImg && (
                        <img src={state.questions[state.openCard.topic+"_"+state.openCard.points].aImg} className="imgPreview"/>
                      )}
                    </>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

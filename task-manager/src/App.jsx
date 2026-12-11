import { useState } from "react";
function Task(){
const [task,setTask]=useState("");
const [tasks,setTasks]=useState([]);
function handleAdd(){
      if(task.trim()!=""){
        setTasks([...tasks, task]);
        setTask("");
      }
    }
function handleUpdate(index) {
    const updated = window.prompt("Update task:", tasks[index]);
    if (updated !== null && updated.trim() !== "") {
      setTasks(
        tasks.map((item, idx) => (idx === index ? updated : item))
      );
    }
  }
function handleDelete(indexToDelete) {
  setTasks(tasks.filter((_, index) => index !== indexToDelete));
}
return(
  <div>
  <input
  type="text"
  value={task}
  onChange={(e)=>setTask(e.target.value)}
  />
  <button onClick={handleAdd}>Add</button> 
  <ul>
    {tasks.map((item,index)=>{
     return (
      <div key={index}>
        <li>{item}</li>
        <button onClick={() => handleUpdate(index)}>Update</button>
        <button onClick={() => handleDelete(index)}>Delete</button>
      </div>
     )
    })}
  </ul>
  </div>
)
}
export default function App(){
  return(
    <div>
      <Task/>
    </div>
  )
}
import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import { MdDeleteOutline } from "react-icons/md";
import { MdOutlineEdit } from "react-icons/md";
import { TbJacket } from 'react-icons/tb'
import Share from "./components/Share.jsx"
// import { JSON,json } from 'express'

function App() {
  let newTodos;
  const [Todo, settodo] = useState("")
  const [Todos, settodos] = useState([])
  const [iscompleted, setiscompleted]=useState(false)
  

  const changetext=(e)=>{   
        settodo(e.target.value) 
  }
  const savelos=()=>{
    localStorage.setItem("todo",JSON.stringify(Todos))
  }
  const savetodo=()=>{
        
    settodos([...Todos,{Todo,iscompleted}])
    savelos();
      settodo("")
      
  }
  useEffect(() => {
    let todo=localStorage.getItem("todo");
    if(todo){
      let todos=  JSON.parse(localStorage.getItem("todo"))
      settodos(todos)
    }
  
  },[])
  

  return (
   <div className=" body bg-black">
   <div className="container relative bg-red-400 min-h-screen w-5/6 m-auto">
    <Navbar/>
    <div>
        <div className='py-3 bg-red-900 flex justify-center items-center gap-8 flex-col'>
       <h1 className="font-black text-2xl">Add Todos</h1>
       <div className="flex  flex-wrap justify-center">
       <input onChange={changetext}  type="text" value={Todo} />
       <div><button onClick={savetodo} disabled={Todo==""} className=" w-16 bg-black text-cyan-50">Save</button></div>
       </div>
      
        </div>

        <div className="flex flex-col items-center gap-10 ">
          <h1 className="font-black text-2xl">Your Todos</h1>
          <div  className= 'Todos text-2xl flex flex-col gap-4 w-2/4 h-auto '>
          {Todos.map((item)=>{
            {if(Todos.length==0) return <div>No Todo is add</div>}
              return <div key={item.Todo} className="flex w-full h-auto bg-red-900 justify-between"><input onClick={()=>{setiscompleted(item.iscompleted=!item.iscompleted)
                savelos();
              }} type="checkbox" />
          <div className={item.iscompleted?"line-through":undefined}>{item.Todo}</div>
            <div className="flex gap-4">
              <button onClick={  ()=>{ 
                const a=Todos.filter((items)=>items.Todo!==item.Todo) 
                  newTodos=[item]
                  console.log(newTodos)
                  settodos(a)
                  savelos();
              }} className=" text-slate-50 rounded-lg"><MdDeleteOutline /></button>
              <button onClick={  ()=>{
                    settodo(item.Todo)
                  const a=Todos.filter((items)=>items.Todo!==item.Todo) 
                  settodos(a)
                  savelos();
              }} className=" text-slate-50 rounded-lg"><MdOutlineEdit /></button>
            </div>
            </div> 
          })}
          </div>
        
        </div>
    </div>
      <Share/>
    </div>
   </div>
    
      
     
      
    
  )
}

export default App

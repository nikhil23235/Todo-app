import React, { useEffect, useState } from 'react'
import Navbar from './assets/components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App(){
  const[todo, setTodo] =useState("")
  const[todos, setTodos] =useState([])

  useEffect(() => {
    let todoString=localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos);
    }
  }, [])
  
  
  const savetolS =(parms) => {
   localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleEdit =(e,id)=>{
  let t = todos.filter(i=>i.id===id)
  setTodo(t[0].todo)
  let newTodos = todos.filter(item=>{
    return item.id!==id;
  })
  setTodos(newTodos)
  savetolS();
  }

  const handleDelete =(e, id)=>{
  let newTodos = todos.filter(item=>{
    return item.id!==id;

  })
  setTodos(newTodos)
  savetolS();
  }

  const handleAdd =()=>{
  setTodos([...todos, {id:uuidv4(),todo, isCompleted: false}])
  setTodo("")
  savetolS();
  }
  const handleChange=(e)=>{
  setTodo(e.target.value)
  }
   
  const handlecheckbox=(e)=>{
  let id = e.target.name;
  console.log(`The Id is ${id}`)
  let index= todos.findIndex(item=>{
  return item.id === id;
  })
  console.log(index)
  let newTodos = [...todos];
  newTodos[index].isCompleted=!newTodos[index].isCompleted;
  setTodos(newTodos)
  savetolS();
  }

  return (
   
 <>
    
<div className=" bg-violet-50  fixed top-0 left-0 w-full h-full">
  <Navbar/>
    <div className='contain bg-violet-300  my-3 p-3 rounded-xl mx-10 min-h-[80vh]'>
             <h2 className='text-lg font-bold text-black'>Add a Todo</h2>
             <input onChange={handleChange} value={todo} type="text" className=' bg-violet-100 w-100'   />
             <button onClick={handleAdd} className='bg-violet-800 mx-2 '>Add</button>
             <h2 className='text-lg font-bold text-black'>Your Todos</h2>
             <div className='todos p-5'>
              {todos.length ===0 && <div className='mx-56'>Todo is Empty</div>}
              {todos.map(item=>{
              
              return<div key={item.id} className='todo flex justify-between w-1/2'>
                <div className='flex gap-5 '>
             <input name={item.id} onChange={handlecheckbox} type="checkbox" value={item.isCompleted}  id="" />
              <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
              </div>
                <div className="buttons p-3 py-1 mx-2 flex h-full ">
                  <button onClick={(e)=>{handleEdit(e, item.id)}} className='mx-2'>Edit</button>
                  <button onClick={(e)=> {handleDelete(e, item.id)}} >Delete</button>
                </div>
              </div>
               })}
              </div>

             
    </div>
</div>
</>
  )
}
export default App

          

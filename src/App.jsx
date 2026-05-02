import React, { useEffect, useState } from 'react'
import { supabase } from './config/supabase/supabase'

const App = () => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [todo, setTodo] = useState([])

   useEffect(()=>{
    fetchTodos()
  }, [])


  //add Todo
  const addTodo = async (e) =>{
    e.preventDefault()
    console.log("Title: ", title, "Descritpion: ", description);

    const {data, error} = await supabase
    .from("Todo")
      .insert([{Title: title, Desc: description}])
      .select()

      if (error) {
            console.log(error);
        } else {
            console.log(data);

        }
  }

  //Read Todo
  const fetchTodos = async () => {
    const {data, error} = await supabase
    .from("Todo")
    .select("*")
    .order("created_at", {ascending: false})

    if (error) {
      console.log(error);
      
      
    }
    else{
      console.log(data);
      setTodo(data)
      
    }
  }
 

  //Delete Operation
  const deleteTodo = async (id)=>{
    const {error} = await supabase
    .from("Todo")
    .delete()
    .eq("id", id)

     if (error) {
            console.log(error)
        } else {
            fetchTodos() // refresh list after delete
        }
    }



  return (
    <>
    <form onSubmit={addTodo} >
      <input onChange={e => setTitle(e.target.value)} type="text" placeholder='Enter Title'  value={title}/>
      <input onChange={e => setDescription(e.target.value)} type="text" placeholder='Enter Description'  value={description}/>
      <button type='submit'>Add Todo</button>
    </form>

    {
      todo.length > 0 ? todo.map((item) =>{
        return <div key={item.id}>
          <div>
            <h1>
              {item.id}
            </h1>
            <h1>
              {item.Title}
              
            </h1>
            <p>{item.Desc}</p>
          </div>
        <div>
          <button onClick={()=> deleteTodo(item.id)}>Delete</button>
          <button>Edit</button>
        </div>
        </div>
      }) : <h2>Todo's to be added</h2>
    }
    </>
  )
}

export default App

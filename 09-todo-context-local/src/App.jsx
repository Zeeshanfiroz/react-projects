import { useState } from 'react'
import './App.css'
import { TodoProvider } from './assets/Context'
import { useEffect } from 'react'
import { TodoItem } from './Components'
import { TodoForm} from './Components'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('zeeshan.context.todos'))
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  const addTodo =(todo)=>{
    setTodos((prev)=>[...prev,{id: Date.now(), ...todo}])
  }
  
  const updateTodo = (id, updatedTodo) => {
  setTodos((prev) =>
    prev.map((todo) => (todo.id === id ? { ...todo, ...updatedTodo } : todo))
  );
};


  const deleteTodo = (id) =>{
    setTodos((prev) => prev.filter((todo)=> todo.id !== id))
  }

  const toggleComplete = (id)=> {
    setTodos((prev)=> prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed}:prevTodo))
  }

  useEffect(() => {
    try {
      localStorage.setItem('zeeshan.context.todos', JSON.stringify(todos))
    } catch {
      console.warn('Storage unavailable. Changes will only last for this session.')
    }
  }, [todos])
  
  

  return (
    <TodoProvider value={{todos,addTodo, updateTodo, deleteTodo, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                        {todos.map((todo)=> (
                          <div key={todo.id}
                          className='w-full'
                          >
                            <TodoItem todo = {todo}/>

                          </div>
                        ))}
                    </div>
                </div>
            </div>
    </TodoProvider>
  )
}

export default App

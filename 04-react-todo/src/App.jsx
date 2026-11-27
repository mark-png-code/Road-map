import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false},
    { id: 2, text: 'Build a To-do App', completed: false},
    { id: 3, text: 'Master React', completed: false},
  ])

  return (
    <main>
      <div className="card">
        <h1>My React To-do</h1>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.text} - {todo.completed ? 'Completed' : 'Pending'}</li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default App

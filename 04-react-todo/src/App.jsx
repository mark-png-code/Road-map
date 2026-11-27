import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false},
    { id: 2, text: 'Build a To-do App', completed: false},
    { id: 3, text: 'Master React', completed: false},
  ])

  const [newText, setNewText] = useState('')

  function holdSubmit(e) {
    e.preventDefault();
    const newTodo = {
      id: Date.now(),
      text: newText ,
      completed: false,
    }
    if (newText.trim() === '') return;
    setTodos([...todos, newTodo]);
    setNewText('');
  }

  function handleToggle(id) {
    setTodos(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <main>
      <div className="card">
        <h1>My React To-do</h1>
        <form onSubmit={holdSubmit} >
          <input value={newText} onChange={(e) => setNewText(e.target.value)} placeholder="Enter a new to-do" />
          <button type="submit">Add a To-do</button>
        </form>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.text} - {todo.completed ? 'Completed' : 'Pending'}
              <input type="checkbox" checked={todo.completed} onChange={() => handleToggle(todo.id)} />
              <button onClick={() => handleDelete(todo.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default App

import { useState } from 'react'
import { useStore } from './store'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn Micro Frontend', completed: true },
    { id: 2, text: 'Build Vite App', completed: false }
  ])

  const cart = useStore((state) => state.cart)
  const cartCount = useStore((state) => state.getCartCount)()

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }])
      setInput('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="todo-container">
      <h1>✓ Todo List</h1>
      
      <div className="cart-badge">
        🛒 Cart Items: <strong>{cartCount}</strong>
      </div>
      
      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button onClick={addTodo} className="add-btn">Add</button>
      </div>

      <div className="stats">
        <span className="stat-item">Total: {todos.length}</span>
        <span className="stat-item">Completed: {todos.filter(t => t.completed).length}</span>
        <span className="stat-item">Pending: {todos.filter(t => !t.completed).length}</span>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              className="todo-checkbox"
            />
            <span className="todo-text">{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="delete-btn"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <div className="empty-state">
          <p>No todos yet! Add one to get started.</p>
        </div>
      )}
    </div>
  )
}

export default App

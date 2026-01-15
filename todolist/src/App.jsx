import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskInput, setTaskInput] = useState('')

  const handleAddTask = () => {
    const value = taskInput.trim()
    if (!value) return

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        text: value,
        completed: false,
      },
    ])

    setTaskInput('')
  }

  const handleToggleTask = (taskId) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

  return (
    <div className="todo-container">
      <h1>To-Do</h1>

      <div className="input-section">
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="add-btn" onClick={handleAddTask}>
          +
        </button>
      </div>

      <ul className="todo-list">
        {tasks.map(task => (
          <li
            key={task.id}
            className={`todo-item ${task.completed ? 'completed' : ''}`}
          >
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={task.completed}
              onChange={() => handleToggleTask(task.id)}
            />
            <span className="todo-text">{task.text}</span>
            <button
              className="delete-btn"
              onClick={() => handleDeleteTask(task.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

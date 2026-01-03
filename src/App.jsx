import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import './App.css'

function App() {
  // 1. Initialize State from LocalStorage
  // We pass a function to useState so this logic only runs once on initial render.
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });

  // 2. useEffect: Save to LocalStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Function to add a new todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // simple unique ID
      text: text,
      completed: false
    };
    // Update state with the new list (old list + new item)
    setTodos([...todos, newTodo]);
  };

  // Function to delete a todo by ID
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Function to toggle completion status
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="app-container">
      <h1>My To-Do List</h1>
      <TodoForm addTodo={addTodo} />

      <div className="todo-list">
        {todos.length === 0 && <p className="empty-msg">No tasks yet! Add one above.</p>}

        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))}
      </div>
    </div>
  )
}

export default App

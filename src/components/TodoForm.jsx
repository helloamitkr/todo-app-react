import { useState } from 'react';

// Props: 'addTodo' is a function passed down from the parent (App)
function TodoForm({ addTodo }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page reload
        if (!input.trim()) return; // Don't add empty tasks

        addTodo(input); // Call the parent function with the new task text
        setInput(''); // Clear input after adding
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add a new task..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="todo-input"
            />
            <button type="submit" className="todo-button">Add</button>
        </form>
    );
}

export default TodoForm;

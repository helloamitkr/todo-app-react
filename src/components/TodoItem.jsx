// Props: 'todo' object and 'deleteTodo' function
function TodoItem({ todo, deleteTodo, toggleComplete }) {
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => toggleComplete(todo.id)} className="todo-text">
                {todo.text}
            </span>
            <button
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
            >
                Delete
            </button>
        </div>
    );
}

export default TodoItem;

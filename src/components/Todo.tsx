
import { useState, useEffect } from "react";
import "../App.css";

// Define the structure of every Todo task.
type TodoType = {
    id: number;
    task: string;
    completed: boolean;
};

function Todo() {

    // Store all Todo tasks in React state.
    // Load previously saved tasks from localStorage when the app starts.
    const [todos, setTodos] = useState<TodoType[]>(() => {
        const savedTodos = localStorage.getItem("todos");

        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    // Store whatever the user types into the input field.
    const [text, setText] = useState<string>("");

    // Store the ID of the task currently being edited.
    // null means no task is currently being edited.
    const [editingId, setEditingId] = useState<number | null>(null);


    // Automatically save tasks whenever the todos state changes.
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);


    // ADD TASK OR SAVE EDITED TASK
    const addItem = () => {

        // Prevent users from adding empty tasks.
        if (!text.trim()) return;

        // Check whether the user is editing an existing task.
        if (editingId !== null) {

            // Find the task with the matching ID and update its text.
            setTodos(prev =>
                prev.map(todo =>
                    todo.id === editingId
                        ? { ...todo, task: text.trim() }
                        : todo
                )
            );

            // Exit editing mode.
            setEditingId(null);

        } else {

            // Create a new task with a unique ID.
            // New tasks are not completed by default.
            const newTodo: TodoType = {
                id: Date.now(),
                task: text.trim(),
                completed: false
            };

            // Add the new task to the existing task list.
            setTodos(prev => [...prev, newTodo]);
        }

        // Clear the input field after adding or editing.
        setText("");
    };


    // EDIT TASK
    const editItem = (todo: TodoType) => {

        // Put the existing task text inside the input field.
        setText(todo.task);

        // Remember which task the user wants to edit.
        setEditingId(todo.id);
    };


    // DELETE TASK
    const removeItem = (id: number) => {

        // Keep every task except the one with the matching ID.
        setTodos(prev => prev.filter(todo => todo.id !== id));

        // If the deleted task was being edited, cancel editing.
        if (editingId === id) {
            setEditingId(null);
            setText("");
        }
    };


    // TOGGLE TASK COMPLETION
    const toggleDone = (id: number) => {

        // Find the selected task and reverse its completed status.
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };


    // CANCEL EDITING
    const cancelEdit = () => {
        setEditingId(null);
        setText("");
    };


    // Count completed and remaining tasks.
    const completedCount = todos.filter(todo => todo.completed).length;
    const pendingCount = todos.length - completedCount;


    return (
        <div className="todo-app">

            {/* App heading */}
            <h4>IAM_Gizmo's Todo App</h4>


            {/* Input and Add/Save button */}
            <div className="todo-app_container">

                <input
                    placeholder="Enter text..."
                    autoFocus
                    maxLength={40}
                    value={text}
                    type="text"

                    // Update the text state whenever the user types.
                    onChange={e => setText(e.target.value)}

                    // Allow the Enter key to add or save a task.
                    onKeyDown={e => {
                        if (e.key === "Enter") {
                            addItem();
                        }
                    }}
                />

                <button onClick={addItem}>
                    {editingId !== null ? "Save Changes" : "Add Task"}
                </button>

                {/* Show Cancel only when editing a task. */}
                {editingId !== null && (
                    <button className="cancel-btn" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}

            </div>


            {/* Task statistics */}
            <div className="todo-stats">
                <span>Total: {todos.length} </span>

                <span>Completed: {completedCount} </span>

                <span>Pending: {pendingCount}</span>
            </div>


            {/* Display an empty message when there are no tasks. */}
              
{/* Display tasks */}
{todos.length === 0 ? (

    // Show this message when there are no tasks.
    <p className="empty-state">
        No tasks yet. Add your first task!
    </p>

) : (

    // Display all tasks when the list is not empty.
    todos.map(todo => (

        <div className="todo-item" key={todo.id}>

            {/* Task name */}
            <span className={todo.completed ? "completed" : ""}>
                {todo.task}
            </span>

            <div className="task-buttons">

                {/* Complete or undo task */}
                <button
                    className={todo.completed ? "done-btn" : "complete-btn"}
                    onClick={() => toggleDone(todo.id)}
                >
                    {todo.completed ? "Completed" : "Mark Done"}
                </button>

                {/* Edit task */}
                <button
                    className="edit-btn"
                    onClick={() => editItem(todo)}
                >
                    Edit
                </button>

                {/* Delete task */}
                <button
                    className="remove-btn"
                    onClick={() => removeItem(todo.id)}
                >
                    🗑
                </button>

            </div>
        </div>
    ))
)}


            {/* Footer */}
            <footer>
                <img src={`${import.meta.env.BASE_URL}react.svg`} alt="React logo" />
                <span>Built With React</span>
            </footer>

        </div>
    );
}

export default Todo;

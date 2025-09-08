import React, { useState } from "react"
import "./ToDoList.css"

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function addTask(event) {
        if (newTask.trim() !== "") {
            setTasks([...tasks, newTask.trim()]);
            setNewTask("");
        }
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }




    return (
        <div className="to-do-list">
            <h1 >To-Do List</h1>

            <div>
                <input type="text"
                    className="todo-input"
                    placeholder="Add a new task"
                    value={newTask}
                    onChange={handleInputChange} />

                <button onClick={addTask} className="add-button">Add Task</button>
            </div>


            <ol className="todo-ol">
                {tasks.map((task, index) => (
                    <li key={index}>
                        <span className="todo-list">{task}</span>
                        <span className="btn-group">
                            <button className="arrow-btn" onClick={() => moveTaskUp(index)} disabled={index === 0}>↑</button>
                            <button className="arrow-btn" onClick={() => moveTaskDown(index)} disabled={index === tasks.length - 1}>↓</button>
                            <button className="todo-delete-btn" onClick={() => deleteTask(index)}>Delete</button>
                        </span>
                    </li>
                ))}
            </ol>
        </div>
    )
}
export default ToDoList
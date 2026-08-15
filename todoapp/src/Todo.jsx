import { useState, useEffect } from "react";

function Todo(){
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState(()=> {
        const saved = localStorage.getItem("todos")
        return saved ? JSON.parse(saved) : []
    })

    useEffect(()=> {
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])

    function addTodo(e){
        e.preventDefault()

        if(task.trim() === "")return;


        const newTodo = {
            id:Date.now(),
            text: task,
            completed: false
        }
        setTodos([...todos, newTodo])
        setTask("")
    }

    function deleteTodo(id){
        setTodos(
            (todos.filter((todo) => (
                todo.id !== id
            )))
        )
    }


    function toggleTodo(id){
        setTodos(
            (todos.map((todo) => (
                todo.id === id
                ?{...todo, completed:!todo.completed}
                :todo
            )))
        )
    }

    return(
        <div className="container">
            <div className="todo-box">
                <h1>Todo App</h1>
                <form onSubmit={addTodo}>
                    <input type="text"
                     value={task}
                      placeholder="Type to search...."
                       onChange={(e)=> setTask(e.target.value)} 
                       />

                      <button type="submit">
                        Add
                      </button>
                </form>
                {todos.length === 0 ? (
                    <p className="empty">No task yet!</p>
                ):(
                    <ul>
                        {todos.map((todo) => (
                            <li key={todo.id}>
                                <span className={todo.completed ? "done": ""} onClick={() => toggleTodo(todo.id)}
                                    >
                                     {todo.text}
                                </span>

                                <button className="delete-btn" onClick={()=> deleteTodo(todo.id)}
                                    >
                                     Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
export default Todo;
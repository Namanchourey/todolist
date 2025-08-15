 import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Todolist() {
    let  [todos, setTodos] = useState([{   task: "sample task" , id: uuidv4() ,isDone:false  }]);
    let [newTodo, setNewTodo] = useState("");

let addNewTask = () => {
    setTodos((prevTodos) =>{
    return [...prevTodos , {   task: newTodo , id: uuidv4() , isDone:false }]
});
setNewTodo("");
};

    let updateTodoValues = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id)=>{
        setTodos((prevTodos) =>{
           return todos.filter((prevTodos) => prevTodos.id != id)
        });
    }
    
let upperCaseAll = () => {
    setTodos((prevTodos) =>
        prevTodos.map((todo) => {
           return{ ...todo,
            task: todo.task.toUpperCase(),}
        })
    );
};

let upperCaseOne = (id) => {
    setTodos((prevTodos) =>
        prevTodos.map((todo) => {
            if(todo.id == id){
            return{ ...todo,
            task: todo.task.toUpperCase(),};}
            else{
                return todo;
            }
        })
    );
}
let marksAsDone = (id) =>{
    setTodos((prevTodos) =>
        prevTodos.map((todo) => {
            if(todo.id == id){
            return{ ...todo,
            isDone: true ,};} 
            else{
                return todo;
            }
        })
    );

}


    
    return (
        <div>
            <h2>TO-Do List</h2>

            <input
                type="text"
                placeholder="Enter todo item"
                value={newTodo}
                onChange={updateTodoValues}
            />
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br /><br />
            <hr />
            <h5>Tasks to do</h5>
            <ul>
                {
                    todos.map((todo) => (
                        <li key={todo.id}>
                        <span style={todo.isDone ? { textDecorationLine : "line-through"} : {} }   > {todo.task}
                        </span>
                        &nbsp;&nbsp;
                        <button onClick={ () => deleteTodo(todo.id)} >Delete</button>
                        <button onClick={ ()=>upperCaseOne(todo.id)}  >uppercase</button>
                        <button onClick={ ()=> marksAsDone(todo.id)}  >Mark As Done</button>

                        </li>
                    ))
                }
            </ul>
            <br />
            <hr />
        <button onClick={upperCaseAll} >upperCase</button>
        </div>
    );
}

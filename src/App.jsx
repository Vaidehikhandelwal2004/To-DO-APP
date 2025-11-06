import React, { useState } from 'react';
import './App.css';

function App() {
  let [todolist, setTodolist] = useState([]); //state variable to hold the list of to-dos

  let saveToDoApp = (event) => {
   
    let todoname = event.target.todoname.value;
//accessing the value of input field-target is form , then todoname is the name of input field, value is the property to get the value
    if (!todolist.includes(todoname)) {
      let finaldoList = [...todolist, todoname];
      //creating a new array spreading by adding the new to-do to the existing list
      setTodolist(finaldoList);//updating the state variable with the new to-do list
    } 
    else {
      alert("Oops! TO-DO name already exists"); 
    }
     event.preventDefault(); //to prevent reloading of the page
  };
let list = todolist.map((value, index) => {
  return (
    <ToDoListItems value={value} key={index} indexNumber={index}
    todolist={todolist}
    setTodolist={setTodolist}
    
    /> //passing the value as prop to ToDoListItems component
  );
 });
    return(
    <div className="App">
      <h1>To-Do List</h1>
      <form onSubmit={saveToDoApp}>
        <input type="text" name="todoname" />
        <button>Save</button>
      </form>
      <div className="outerDiv">
      <ul>
   {list}
      </ul>
       </div>
    </div>
  );
}


export default App;

function ToDoListItems({value , indexNumber, todolist,setTodolist}){
let[status,setStatus]=useState(false);


  let deleteRow = () => {
  let finalData=todolist.filter((v,i)=>i!=indexNumber)
  setTodolist(finalData);
}
let checkStatus=()=>{
  setStatus(!status);
}
  return(
     <li className={(status)? 'completetodo ': ''} onClick={checkStatus}>{value} <span onClick={deleteRow}>&times;</span></li>
  );
}
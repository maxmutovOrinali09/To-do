import { TbEdit } from "react-icons/tb";
import { MdOutlineDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';
import { useState, useEffect, Fragment } from 'react';

function App() {
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem('todos')) || []);
  
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === '') return;
  
    if (editId) {
      setTodos(
        todos.map(todo =>
          todo.id === editId ? { ...todo, text: input } : todo
        )
      );
  
      setEditId(null);
    } else {
      setTodos([...todos, { text: input, id: uuidv4() }]);
    }
  
    setInput('');
  }

  function editTodo(todo) {
  
    setInput(todo.text);
    setEditId(todo.id);
  }

  function deleteTodo(uid) {
    setTodos(todos.filter(todo => todo.id !== uid));
  }

  return (
    <Fragment>
      <div className="BOSHI">
  
        <h1 >My Todo List</h1>
  
        <div className="main">
  
          <input
            type="text"
            className="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
  
          <button className="btn" onClick={addTodo}>
            {editId ? "Save" : "Add Todo"}
          </button>
  
        </div>
  
        <ul className='todoUl'>
          {todos.map(todo => {
 
            return (

              <div className="orta"
                key={todo.id}
              
              >

                <h2>{todo.text}</h2>

                <div
               className="oxiri"
                 >

                  <TbEdit className="edit" onClick={() => editTodo(todo)} style={{ cursor: "pointer" }} />
                  <MdOutlineDelete className="delete" onClick={() => deleteTodo(todo.id)} style={{ cursor: "pointer" }} />

                </div>
              </div>
            );
          })}

        </ul>

      </div>
    </Fragment>
  );
}
  

export default App;
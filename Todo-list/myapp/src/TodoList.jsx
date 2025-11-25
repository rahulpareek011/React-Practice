import React,{useState} from 'react'

const TodoList = () => {
 // State 1: To manage the input value as the user types
  const [inputValue, setInputValue] = useState('');
  // State 2: To store the list of todos
  const [todos, setTodos] = useState([]);

  const handleInputChange= (event) => {
    setInputValue(event.target.value);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (inputValue.trim() === '') return; // Don't add empty todos
    setTodos([...todos,inputValue])
    setInputValue('')
  }

  const handleDeleteClick = (indexToBeDeleted) =>{
    const updatedTodos = todos.filter((item,index)=> index!==indexToBeDeleted)
    setTodos(updatedTodos)
  }

  console.log(todos)

  return (
    <div>
      <h2>TodoList</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder='Add anything..'
          value={inputValue}
          onChange={handleInputChange}
        />
        <button type='submit' id='listSubmit'>Submit</button>
      </form>
      
      <ul>
        {todos.map((todo,index)=>(
          <div key={index} style={{display: 'flex', alignItems: 'center'}}>
            <li>{todo}</li>
            <button onClick={() => handleDeleteClick(index) } style={{marginLeft: '10px',marginBottom: '2px'}}>
              Complete
            </button>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default TodoList

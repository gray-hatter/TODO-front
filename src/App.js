import React, { useEffect, useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/todos")
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  const addTodo = async () => {
    const res = await fetch("http://localhost:5000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setText("");
  };

  const deleteTodo = async (id) => {
    await fetch("http://localhost:5000/todos/" + id, { method: "DELETE" });
    setTodos(todos.filter(t => t._id !== id));
  };

  return (
    <div className="app">
      <h1>My TODO List</h1>
      <div className="input-area">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="New todo..." />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(t => (
          <li key={t._id}>
            {t.text}
            <button onClick={() => deleteTodo(t._id)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

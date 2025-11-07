import { useEffect, useState } from 'react';
import { db } from './db';
import Header from './components/Header';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    const allTodos = await db.todos.toArray();
    setTodos(allTodos);
  }

  async function addTodo(e) {
    e.preventDefault();
    if (!newTodo.trim()) return;
    await db.todos.add({ title: newTodo, completed: false });
    setNewTodo('');
    loadTodos();
  }

  async function toggleTodo(id) {
    const todo = await db.todos.get(id);
    await db.todos.update(id, { completed: !todo.completed });
    loadTodos();
  }

  async function deleteTodo(id) {
    await db.todos.delete(id);
    loadTodos();
  }

  return (
    <div className="container w-screen">
      <div>
        <Header />
      </div>
      <div className="h-full">
        <h1>Offline ToDo</h1>
        <form onSubmit={addTodo}>
          <input
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a task"
          />
          <button>Add</button>
        </form>

        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <span
                style={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? 'gray' : 'black',
                }}
              >
                {todo.title}
              </span>
              <div>
                <button onClick={() => toggleTodo(todo.id)}>✔</button>
                <button onClick={() => deleteTodo(todo.id)}>🗑</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

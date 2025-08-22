import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]); // start as array
  const [title, setTitle] = useState("");
  const API_URL = import.meta.env.VITE_API_URL;

  const getTasks = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/tasks`);
      // Adjust this depending on your API shape:
      // If API returns { tasks: [...] }
      const data = res.data?.tasks ?? res.data;
      setTasks(Array.isArray(data) ? data : []); // ensure array
    } catch (err) {
      console.error("Failed to fetch tasks", err);
      setTasks([]); // fail-safe
    }
  };

  const createTask = async () => {
    if (!title.trim()) return;
    try {
      await axios.post(`${API_URL}/api/tasks`, { title });
      setTitle("");
      await getTasks();
    } catch (err) {
      console.error("Failed to create task", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/tasks/${id}`);
      await getTasks();
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div>
      <h2>Task Manager</h2>
      <input
        type="text"
        value={title}
        placeholder="Enter the Task..."
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

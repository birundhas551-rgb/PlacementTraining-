
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [clg, setClg] = useState("");
  const [status, setStatus] = useState("pending");
  const [editId, setEditId] = useState(null);

  // GET - Display all tasks
  const getTasks = async () => {
    try {
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  // POST - Add task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim() || !clg.trim()) {
      alert("Please enter task and college name");
      return;
    }

    try {
      if (editId) {
        // PUT - Update task
        await axios.put(`${API}/${editId}`, {
          title,
          status,
          clg
        });
        alert("Task updated successfully");
      } else {
        // POST - Create task
        await axios.post(`${API}/post`, {
          id: Date.now(),
          title,
          status,
          clg
        });
        alert("Task added successfully");
      }

      setTitle("");
      setClg("");
      setStatus("pending");
      setEditId(null);
      getTasks();

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  // Edit task
  const editTask = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setClg(task.clg);
    setStatus(task.status);
  };

  // DELETE - Remove task
  const deleteTask = async (id, taskTitle) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await axios.delete(
        `${API}/${encodeURIComponent(taskTitle)}`
      );
      alert("Task deleted successfully");
      getTasks();
    } catch (error) {
      console.log(error);
      alert("Unable to delete task");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setClg("");
    setStatus("pending");
  };

  return (
    <div className="app">

      <header className="header">
        <h1>Task Manager</h1>
        <p>Manage your daily learning activities</p>
      </header>

      <div className="container">

        {/* Task Form */}
        <div className="form-card">
          <h2>{editId ? "Update Task" : "Add New Task"}</h2>

          <form onSubmit={addTask}>

            <label>Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label>College Name</label>
            <input
              type="text"
              placeholder="Enter college name"
              value={clg}
              onChange={(e) => setClg(e.target.value)}
            />

            <label>Task Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>

            <button type="submit" className="submit-btn">
              {editId ? "Update Task" : "Add Task"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}

          </form>
        </div>

        {/* Task List */}
        <div className="task-section">

          <div className="task-heading">
            <h2>My Tasks</h2>
            <span>{tasks.length} Tasks</span>
          </div>

          <div className="task-grid">

            {tasks.length === 0 ? (
              <p>No tasks available. Add your first task!</p>
            ) : (

              tasks.map((task) => (
                <div className="task-card" key={task.id}>

                  <div className="task-top">
                    <h3>{task.title}</h3>

                    <span className={
                      task.status === "completed"
                        ? "completed"
                        : "pending"
                    }>
                      {task.status}
                    </span>
                  </div>

                  <p>
                    <strong>College:</strong> {task.clg || "Not provided"}
                  </p>

                  <p>
                    <strong>ID:</strong> {task.id}
                  </p>

                  <div className="actions">

                    <button
                      className="edit-btn"
                      onClick={() => editTask(task)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id, task.title)}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))

            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;

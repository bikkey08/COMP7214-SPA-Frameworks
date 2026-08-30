import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  function addTask(e) {
    e.preventDefault();

    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: text,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setText("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <div className="container">

      <h1>React SPA Task Board</h1>

      <p className="subtitle">
        REST API + React State Management Example
      </p>

      <form onSubmit={addTask}>

        <input
          type="text"
          placeholder="Enter a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button>Add Task</button>

      </form>

      {loading ? (

        <h3>Loading tasks...</h3>

      ) : (

        <ul>

          {tasks.map((task) => (

            <li
              key={task.id}
              className={task.completed ? "completed" : ""}
            >

              <span onClick={() => toggleTask(task.id)}>
                {task.title}
              </span>

              <button
                className="deleteBtn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>

            </li>

          ))}

        </ul>

      )}

      <div className="info">

        <h3>About this SPA</h3>

        <p>
          This application retrieves tasks from the JSONPlaceholder REST API
          using the Fetch API. React's useEffect() hook performs the HTTP GET
          request when the component loads. The returned JSON data is stored
          using useState(), causing React to automatically update the user
          interface.
        </p>

        <p>
          Users can also add, delete and mark tasks as completed without
          refreshing the webpage, demonstrating the behaviour of a Single
          Page Application.
        </p>

      </div>

    </div>
  );
}

export default App;
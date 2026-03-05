import { useState } from "react";

function AddTask({ addTask }) {

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Title is required");
      return;
    }

    if (title.length < 3) {
      setError("Title must be at least 3 characters");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      priority,
      completed: false
    };

    addTask(newTask);

    setTitle("");
    setPriority("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 mr-2 bg-amber-50"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border p-2 mr-2 bg-fuchsia-500"
      >
        <option className=""value="">Priority</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="bg-emerald-500 text-white px-3 py-2">
        Add Task
      </button>

      {error && <p className="text-red-500">{error}</p>}

    </form>
  );
}

export default AddTask;
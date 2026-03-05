function TaskItem({ task, deleteTask, toggleTask }) {

  return (
    <div className="border p-3 m-2 flex justify-between items-center bg-amber-200 ">

      <div>
        <h3 className="text-3xl">
          {task.completed && "✔️ "} {task.title}
        </h3>
        <p>Priority: {task.priority}</p>
      </div>

      <div>
        <button
          onClick={() => toggleTask(task.id)}
          className="bg-green-500 text-white px-2 py-1 mr-2"
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 text-white px-2 py-1"
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default TaskItem;
import { useState } from "react";
import AddTask from "./AddTask";
import TaskLists from "./TaskLists";
import TaskCount from "./TaskCount";

function TaskManager() {

  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="p-5">

      <AddTask addTask={addTask} />

      <TaskCount tasks={tasks} />

      <TaskLists
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>
  );
}

export default TaskManager;
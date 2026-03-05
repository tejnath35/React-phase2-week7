function TaskCount({ tasks }) {

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;

  return (
    <div className="p-3">
      <h3>Total Tasks: {total}</h3>
      <h3>Completed Tasks: {completed}</h3>
    </div>
  );
}

export default TaskCount;
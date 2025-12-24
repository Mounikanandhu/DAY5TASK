function TaskList() {
  const tasks = [
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Practice JS", completed: false },
  ];

  return (
    <ul>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{ color: task.completed ? "green" : "black" }}
        >
          {task.text}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;

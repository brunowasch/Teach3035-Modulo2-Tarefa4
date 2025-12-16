import React, { useContext, useState } from "react";
import { Header, Footer } from "../components/index";
import TaskContext from "../contexts/TaskContext";
import "../App.css";

type TaskItem = {
  id: number;
  text: string;
  done: boolean;
};

function IndexPage() {
  const { task, setTask } = useContext(TaskContext);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [nextId, setNextId] = useState(0);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask = {
      id: nextId,
      text: task,
      done: false,
    };
    setNextId((prev) => prev + 1);
    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleDone = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div id="root">
      <div className="app-container">
        <div className="app-content">
          <Header />

          <form onSubmit={handleAddTask}>
            <label htmlFor="task-written">Tarefa: </label>
            <input
              type="text"
              id="task-written"
              placeholder="Digite a tarefa: "
              value={task}
              onChange={(e) => setTask(e.target.value)}
              required
            />
            <button type="submit">Adicionar</button>
          </form>

          <div className="task-container">
            {tasks.map((item) => (
              <div key={item.id} className="task-item">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleDone(item.id)}
                />
                <span
                  style={{
                    textDecoration: item.done ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>
                <button onClick={() => deleteTask(item.id)}>Excluir</button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default IndexPage;
